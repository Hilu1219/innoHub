\# 🚀 InnoHub - National Innovation \& Startup Collaboration Platform



\## 📋 Overview

InnoHub is a web platform that connects startups, innovators, and mentors to foster innovation and collaboration across the nation.



\## 🎯 Features



\### 👥 User Roles

\- \*\*🏢 Startups\*\*: Post challenges, review solutions, collaborate with innovators

\- \*\*💡 Innovators\*\*: Browse challenges, submit solutions, build reputation

\- \*\*👨‍🏫 Mentors\*\*: Review solutions, rate quality, provide feedback



\### ✅ Working Features

\- ✅ User Registration (3 roles: Startup, Innovator, Mentor)

\- ✅ Login/Logout System

\- ✅ Profile Management with image upload

\- ✅ Role-based Dashboard

\- ✅ Challenge Browsing \& Details

\- ✅ Admin Panel

\- ✅ User Management



\## 🛠️ Technology Stack



| Layer | Technology |

|-------|------------|

| \*\*Backend\*\* | Django (Python) |

| \*\*Database\*\* | SQLite |

| \*\*Frontend\*\* | HTML, CSS, JavaScript |

| \*\*Authentication\*\* | Django's built-in auth |



\## 🚀 How to Run Locally



\### Prerequisites

\- Python 3.8+

\- pip



\### Installation Steps



```bash

\# 1. Clone the repository

git clone https://github.com/Hilu1219/innoHub.git

cd innoHub



\# 2. Create virtual environment

python -m venv venv



\# 3. Activate virtual environment

\# On Windows:

venv\\Scripts\\activate

\# On Mac/Linux:

source venv/bin/activate



\# 4. Install dependencies

pip install django django-crispy-forms pillow



\# 5. Setup database

python manage.py makemigrations

python manage.py migrate



\# 6. Create superuser (admin)

python manage.py createsuperuser



\# 7. Run the server

python manage.py runserver

