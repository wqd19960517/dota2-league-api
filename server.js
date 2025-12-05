import express from 'express';
import fetch from 'node-fetch';  // 使用 import 替代 require
import cors from 'cors';

const app = express();
const port = 5001;
const cors = require('cors');
app.use(cors());  // 允许跨域请求

// 获取 Steam API 的数据
app.get('/api/player-league-stats', async (req, res) => {
    const playerId = req.query.playerId;  // 从查询参数中获取 playerId
    const apiKey = 'YOUR_API_KEY';        // 你的 Steam API 密钥
    const url = `https://api.steampowered.com/IDota2Match_570/GetMatchHistory/v1?key=${apiKey}&account_id=${playerId}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // 你可以根据需要处理并返回相关的数据
        res.json({
            playerInfo: {
                name: 'PlayerName', // 用返回的数据填充
                rank: 'Legendary',  // 用返回的数据填充
            },
            leagueStats: data.result.matches.map(match => ({
                name: `League ${match.match_id}`, // 用返回的数据填充
            })),
        });
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).json({ error: 'Failed to fetch data' });
    }
});

// 启动服务器
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
