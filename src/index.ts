import express, { Express, Request, Response } from 'express';

const app: Express = express();
const port: number = 3000;

app.use(express.json());

interface User {
id: number,
brand: string,
model: string,
year: number,
available: boolean
}

const users = [
{ id: 1, brand: "Toyota", model: "Hilux", year: 2020, available: true },
{ id: 2, brand: "Chevrolet", model: "Spark", year: 2018, available: false },
{ id: 3, brand: "ferrari", model: "b1", year: 2019, available: true }
];

app.get('/users', (req: Request, res: Response) => {
    console.log(users);
    res.status(200).json(users).send();
});

app.get('/users/id', (req: Request, res: Response) => {
    const available = users.filter(u => u.available);
    res.json(available);
});
app.post('/users', (req: Request, res: Response) => {
    const{ brand, model, year } = req.body;
    if(!brand || !model || !year){
        return res.status(400).json({message: 'Faltan datos'});
    }
    const newUser: User = {
        id: users.length + 1,
        brand,
        model,
        year,
        available: true
    };
    users.push(newUser);
    res.status(201).json(newUser);
});
app.put('/users', (req: Request, res: Response) => {
    const { id, brand, model, year, available } = req.body;
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    users[userIndex] = { id, brand, model, year, available };
    res.json(users[userIndex]);
});

app.patch('/users', (req: Request, res: Response) => {
    const { id, available } = req.body;
    const user = users.find(u => u.id === id);
    if (!user) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    user.available = available;
    res.json(user);
});

app.delete('/users', (req: Request, res: Response) => {
    const { id } = req.body;
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
        return res.status(404).send('Usuario no encontrado');
    }
    users.splice(userIndex, 1);
    res.status(200).json({ message: 'Usuario eliminado' });
});
app.listen(port, () => {
    console.log(`la aplicacion esta corriendo en http://localhost:${port}`);
});