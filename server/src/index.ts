import app from "./app.ts";

const PORT = 3000;

app.listen(PORT, (error) => {
    if(error) throw error;
    console.log(`Server running on http://localhost:${PORT}`)
});