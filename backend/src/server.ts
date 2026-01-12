import app from './app';

const PORT = process.env.PORT || 3000;

async function main() {
    try {
        // Check DB connection (optional check, better done via health check)
        // await prisma.$connect();
        // console.log('Connected to Database');

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

main();
