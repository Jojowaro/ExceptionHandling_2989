class ValidationError_2989 extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError_2989";
    }
}

class DatabaseError_2989 extends Error {
    constructor(message) {
        super(message);
        this.name = "DatabaseError_2989";
    }
}

class UserService_2989 {
    static validateEmail_2989(email) {
        if (typeof email !== "string")
            throw new ValidationError_2989("Email harus berupa string.");

        if (!email.includes("@") || !email.includes("."))
            throw new ValidationError_2989("Email tidak valid. Harus berisi @ dan domain.");
    }

    static validatePassword_2989(password) {
        if (typeof password !== "string")
            throw new ValidationError_2989("Password harus berupa string.");

        const min8 = password.length >= 8;
        const hasUpper = /[A-Z]/.test(password);
        const hasLower = /[a-z]/.test(password);
        const hasDigit = /[0-9]/.test(password);

        if (!min8 || !hasUpper || !hasLower || !hasDigit) {
            throw new ValidationError_2989(
                "Password minimal 8 karakter, harus ada huruf besar, kecil, dan angka."
            );
        }
    }

    static async login_2989(email, password) {
        try {
            this.validateEmail_2989(email);
            this.validatePassword_2989(password);

            const user = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (email !== "admin@app.com") {
                        reject(new DatabaseError_2989("User tidak ditemukan di database."));
                    } else {
                        resolve({
                            email: "admin@app.com",
                            role: "admin",
                            status: "logged in",
                        });
                    }
                }, 500);
            });

            return user;

        } catch (error) {
            throw error;
        } finally {
            console.log("Cleanup login attempt");
        }
    }
}

async function testLogin_2989() {
    const tests = [
        { email: "invalid", password: "Test2989" },
        { email: "budi@example.com", password: "short" },
        { email: "user@app.com", password: "Valid123" },
        { email: "admin@app.com", password: "Rahasia123" },
    ];

    for (const t of tests) {
        try {
            const user = await UserService_2989.login_2989(t.email, t.password);
            console.log("Login berhasil:", user);

        } catch (error) {
            if (error instanceof ValidationError_2989) {
                console.error("Validasi gagal:", error.message);
            } else if (error instanceof DatabaseError_2989) {
                console.error("Database error:", error.message);
            } else {
                console.error("Error tidak terduga:", error.message);
                throw error;
            }
        }
    }
}

testLogin_2989();
