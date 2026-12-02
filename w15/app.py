
from flask import Flask, render_template, request, redirect, session
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = "mysecretkey"

# Create database
con = sqlite3.connect("users.db")
con.execute("""CREATE TABLE IF NOT EXISTS users
(id INTEGER PRIMARY KEY AUTOINCREMENT,
username TEXT, password TEXT)""")
con.close()

# Registration
@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        username = request.form["username"]
        password = request.form["password"]

        if not username or len(password) < 8:
            return "Enter username and password (minimum 8 characters)"

        hashed = generate_password_hash(password)

        con = sqlite3.connect("users.db")
        cur = con.cursor()

        try:
            cur.execute("INSERT INTO users (username, password) VALUES (?, ?)",
                        (username, hashed))
            con.commit()
        except sqlite3.IntegrityError:
            con.close()
            return "Username already exists"

        con.close()
        return redirect("/login")

    return render_template("register.html")


# Login
@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form["username"]
        password = request.form["password"]

        con = sqlite3.connect("users.db")
        cur = con.cursor()

        cur.execute("SELECT * FROM users WHERE username=?", (username,))
        user = cur.fetchone()
        con.close()

        if user and check_password_hash(user[2], password):
            session["user"] = username
            return redirect("/home")

        return "Invalid username or password"

    return render_template("login.html")


# Home
@app.route("/home")
def home():
    if "user" in session:
        return render_template("home.html")

    return redirect("/login")


# Logout
@app.route("/logout")
def logout():
    session.pop("user", None)
    return redirect("/login")

@app.route("/")
def index():
    return redirect("/login")


if __name__ == "__main__":
    app.run(debug=True)
