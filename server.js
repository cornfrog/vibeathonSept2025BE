import express from "express";

const vibeathon = express();

vibeathon.use(express.json());

vibeathon.get("/", (request, response) => {
    return response.json({
        message: "hello from root"
    })
});

vibeathon.listen(3030, () => {
    console.log(`Vibeathon Api Running: 3030`);
});