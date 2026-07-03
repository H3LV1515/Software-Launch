import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("==================================");
    console.log(" Software Launch API");
    console.log(` Servidor: http://localhost:${PORT}`);
    console.log(` Ambiente: ${process.env.NODE_ENV}`);
    console.log ("==================================");
});