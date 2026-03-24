# 🌐 Cloud Application Project  
## 🧠 Advanced Smart Quote Generator  

> TICT4262 – Cloud Application Development  
> ICAE02  

---

## 📌 Project Overview  

This project is a **Dockerized backend web application** built using **Node.js and Express.js**.  
It allows users to generate dynamic quotes based on selected categories and optional keywords through an interactive frontend interface.

The application is containerized using Docker and runs on **PORT 8080**, making it portable and ready for cloud deployment.

---

## ✨ Features  

✅ Interactive UI with modern design 
<img width="1920" height="971" alt="cd" src="https://github.com/user-attachments/assets/4fd0fd23-86eb-44c0-ba32-7a79d0356d20" />

✅ Multiple quote categories (Life, Success, Motivation, Humor)  
<img width="1920" height="968" alt="cdq" src="https://github.com/user-attachments/assets/68137aeb-84d8-44bd-98ac-17fc03b8f109" />

✅ Optional keyword-based filtering  
<img width="1920" height="968" alt="cd1" src="https://github.com/user-attachments/assets/8d571aec-4ad8-4a7a-9e32-b615d70f1f5c" />

✅ Dynamic backend response (API-based)  
<img width="1920" height="974" alt="cdw" src="https://github.com/user-attachments/assets/19c957ee-97ff-4de0-ad04-abd3d323d2f1" />

✅ Docker containerization  
✅ Runs on port 8080  

---

## 🛠️ Technologies Used  

- ⚡ Node.js  
- 🚀 Express.js  
- 🎨 HTML5, CSS3, JavaScript  
- 🐳 Docker  
- ☁️ Docker Hub  

---


---

## ⚙️ How to Run the Project  

### 🔹 1. Build Docker Image  

```bash
docker build -t username/myimg:v1 .
```
### 🔹  2. Run Container 
```
docker run -p 8080:8080 username/myimg:v1
```
### 🔹 3. Open in Browser

```
http://localhost:8080
````
## 🏗️ Project Structure

User Browser
     │
     ▼
Frontend (HTML/CSS/JS)
     │
     ▼
Node.js Backend (Express API)
     │
     ▼
Docker Container (Port 8080)
