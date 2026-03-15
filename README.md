# 📝 Todo App — CA2 Private Cloud Deployment

> **Module:** B8IS003 — Cloud Infrastructure & Virtualisation  
> **Institution:** Dublin Business School  
> **Assessment:** CA2 — Private Cloud Design & Containerised Application Deployment  
> **Submission Date:** 16th March 2026  
> **Academic Year:** 2025/2026  
> **Lecturer:** Paul Laird

---

## 👥 Group Members

| Name | Student ID |
|------|-----------|
| Rodrigo Xavier Ramos | 20059753 |
| Fady Abdelrahman Mohamed | 20053593 |

> 📧 **Project account:** `fadyabdelrahman789@gmail.com` — created specifically for this project (Google Cloud, GitHub, and other platform registrations).

---

## 📋 Project Overview

This project demonstrates the design, implementation, and deployment of a containerized todo tracking web application on a **private cloud infrastructure**. The solution simulates an on-premises private cloud environment using Google Cloud Platform's IaaS offering, with Docker containerization ensuring portability, consistency, and data persistence.

**Key Achievements:**
- ✅ Private cloud VM configured on Google Cloud Compute Engine
- ✅ Todo application fully containerized with Docker
- ✅ Data persistence implemented via Docker volumes
- ✅ Secure network access via firewall rules and port mapping
- ✅ Automated deployment script for repeatable deployments
- ✅ 21/21 tests passed across all test categories

---

## 🏗️ Architecture

```text
[Internet Users]
       ↓
[Google Cloud Firewall — Port 8080 Open]
       ↓
[VM Instance: Ubuntu 22.04 LTS]
├── Docker Engine
│   └── [Container: todo-app-persistent]
│        ├── Node.js / Express Application (Port 3000)
│        └── API Routes & Business Logic
└── [Docker Volume: todo-db]
    └── Persistent JSON data storage (/etc/todos)
