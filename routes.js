const express = require('express');
const bcrypt = require('bcrypt');
const User = require('./models/User.js');
const Course = require('./models/Course.js');

const router = express.Router();

// ROTA GET - HOME
router.get('/', (req, res) => {
    res.send('Servidor rodando!');
});

// ROTAS GET - LISTAR USUÁRIOS E CURSOS
router.get('/users', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 0;
        const usersPerPage = 2;
        const users = await User.find()
            .sort({ createdAt: -1 })
            .skip(page * usersPerPage)
            .limit(usersPerPage);
        res.status(200).json(users);
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
        res.status(500).json({ 
            message: 'Erro ao buscar usuários',
            error: error.message 
        });
    }
});

router.get('/courses', async (req, res) => {
    try{
        const courses = await Course.find();
        res.status(200).json(courses);
    } catch(error){
        console.error('Erro ao buscar cursos:', error);
        res.status(500).json({ 
            message: 'Erro ao buscar cursos',
            error: error.message 
        });
    }
})

// ROTA POST - REGISTRAR CURSO
router.post('/courses/register', async (req, res) => {
    try{
        const { name, description, workload } = req.body;

        // VALIDA SE OS CAMPOS OBRIGATÓRIOS FORAM PREENCHIDOS
        if (!name || !description || !workload) {
            return res.status(400).json({ 
                message: 'Nome, descrição e carga horária são obrigatórios' 
            });
        }

        // CRIA NOVO CURSO
        const newCourse = new Course({
            name,
            description,
            workload
        });

        // SALVA NO BANCO DE DADOS
        await newCourse.save();

        // SE TUDO OCORREU BEM, RETORNA O CURSO REGISTRADO
        res.status(201).json({
            message: 'Curso registrado com sucesso',
            course: {
                id: newCourse._id,
                name: newCourse.name,
                description: newCourse.description,
                workload: newCourse.workload
            }
        });
    } catch (error) {
        console.error('Erro ao registrar curso:', error);
        res.status(500).json({ 
            message: 'Erro ao registrar curso',
            error: error.message 
        });
    }
});

// ROTA POST - REGISTRAR USUÁRIO
router.post('/users/register', async (req, res) => {
    try {
        const { name, email, password, course, unit } = req.body;

        // VALIDA SE OS CAMPOS OBRIGATÓRIOS FORAM PREENCHIDOS
        if (!name || !email || !password) {
            return res.status(400).json({ 
                message: 'Nome, email e senha são obrigatórios' 
            });
        }

        // VERIFICA SE O EMAIL JÁ ESTÁ CADASTRADO
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ 
                message: 'Email já cadastrado' 
            });
        }

        // CRIPTOGRAFA A SENHA ANTES DE SALVAR
        const hashedPassword = await bcrypt.hash(password, 10);

        // CRIA USUÁRIO
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            course,
            unit
        });

        // SALVA NO BANCO DE DADOS
        await newUser.save();

        // SE TUDO OCORREU BEM, RETORNA O USUÁRIO REGISTRADO
        res.status(201).json({ 
            message: 'Usuário registrado com sucesso',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                course: newUser.course,
                password: newUser.password
            }
        });

    } catch (error) {
        console.error('Erro ao registrar usuário:', error);
        res.status(500).json({ 
            message: 'Erro ao registrar usuário',
            error: error.message 
        });
    }
});


// 
module.exports = router;