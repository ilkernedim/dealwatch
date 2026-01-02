# 📉 DealWatch - Automated Price Tracker

**DealWatch** is a modern, full-stack web application designed to track product prices across major e-commerce platforms in Turkey. It automatically monitors price changes in the background and notifies users via email when a discount is detected.

Built with **Next.js 15**, **TypeScript**, and **Prisma**, featuring a robust background job system powered by **BullMQ** and **Redis**.



## 🚀 Features

* **Real-time Scraping:** Fetches live pricing data using advanced parsing techniques (JSON-LD & DOM).
* **Background Jobs:** Automated price checks every hour using a dedicated Worker.
* **Email Notifications:** Sends instant alerts when a price drop is detected.
* **Dashboard Analytics:** Visual summary of total savings, active tracks, and big drops.
* **User Authentication:** Secure login and registration system via NextAuth.js.
* **Modern UI:** Responsive, dark-mode design built with Tailwind CSS.

## 🛒 Supported Platforms

DealWatch is optimized to work seamlessly with the following platforms:

* ✅ **Amazon Turkey** (amazon.com.tr)
* ✅ **Trendyol** (trendyol.com)
* ✅ **Vatan Bilgisayar** (vatanbilgisayar.com)

*Note: While it may work on other sites, the parser is specifically tuned for the DOM structures of these retailers.*

## 🛠️ Tech Stack

* **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Database:** [PostgreSQL](https://www.postgresql.org/)
* **ORM:** [Prisma](https://www.prisma.io/)
* **Queue/Worker:** [BullMQ](https://docs.bullmq.io/) & [Redis](https://redis.io/)
* **Scraping:** [Cheerio](https://cheerio.js.org/) & Axios
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Auth:** [NextAuth.js](https://next-auth.js.org/)

## ⚙️ Installation & Setup

### Prerequisites
* Node.js (v18+)
* PostgreSQL Database
* Redis Server (Required for background jobs)

### 1. Clone the repository
```bash
git clone [https://github.com/ilkernedim/dealwatch.git](https://github.com/ilkernedim/dealwatch.git)
cd dealwatch

2. Install dependencies

Bash
npm install
3. Environment Variables

Create a .env file in the root directory and add the following:

Code snippet
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/dealwatch?schema=public"

# NextAuth
NEXTAUTH_SECRET="your-super-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Redis (For Worker)
REDIS_HOST="localhost"
REDIS_PORT="6379"

# Email (Optional - for notifications)
# EMAIL_SERVER=...
# EMAIL_FROM=...
4. Database Setup

Push the schema to your database:

Bash
npx prisma db push
npx prisma generate
🏃‍♂️ Running the Application
To run the full system, you need to start both the Web App and the Worker Process.

1. Start the Web App (Frontend/API)

Bash
npm run dev
Access the app at http://localhost:3000

2. Start the Background Worker

Open a new terminal and run:

Bash
npx tsx worker/index.ts
This service handles the automated price checking every hour.

📂 Project Structure
app/: Next.js App Router pages and API routes.

components/: Reusable UI components (ItemCard, Sidebar, etc.).

lib/: Utility functions, database connection, and scraper logic.

worker/: Background job processor for price tracking.

prisma/: Database schema and migrations.

🤝 Contributing
Contributions are welcome! Please fork the repository and create a pull request for any features or bug fixes.

📄 License
This project is licensed under the MIT License.

Developed by ilkernedim