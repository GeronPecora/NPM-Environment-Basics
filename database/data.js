async function connectDatabase(user, password) {
if (user === process.env.USERDATABASE && password === process.env.PASSWORDDATABASE) {
    console.log("Conexão com o banco de dados realizada com sucesso!");
    } else{
        console.log("Usuário ou senha inválidos. Conexão com o banco de dados falhou.");
    }
}

export default connectDatabase;