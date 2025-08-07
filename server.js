const express = require(`express`);

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <head>
    <style>
    .container {
    width: 600px;
    height: 200px;
    background: #F0F0F0;
    box-shadow: 3px 3px 10px rgba(0, 0, 0, 0.5);
    background-position: center;
    border-radius: 12px;
    }

    body{  
    justify-content: center;
    align-items: center;
    display: flex;
    }

    h1{
    font-size: 36px;
    text-align: center;
    }

    p{
    font-size: 24px;
    justify-content: center;
    text-align: center;
    }


    </style>

    </head>

    <body>
    <div class = "container"> 
        <h1 style="color: red", "font = Arial", "fontsize: 14px" > Server Under Maintenance </h1>
        <p> We are currently performing schedule maintenance. Please check back later.Thank you for your patience! </p>
    </div>
    
    </body>


    </html>`);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


