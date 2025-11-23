// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
    getFirestore,
    collection,
    doc,
    setDoc,
    getDoc,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Config Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCl2KzoccAEuRkp6ggakioXXtRjykXSZYs",
  authDomain: "fabio-5ff6c.firebaseapp.com",
  projectId: "fabio-5ff6c",
  storageBucket: "fabio-5ff6c.firebasestorage.app",
  messagingSenderId: "377712529592",
  appId: "1:377712529592:web:6c89c859076c61064a644d",
  measurementId: "G-7Z7PV991SF"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ===== CADASTRAR =====
export async function cadastrar() {
    const nome = document.getElementById("cadNome").value;
    const email = document.getElementById("cadEmail").value;
    const senha = document.getElementById("cadSenha").value;

    try {
        const cred = await createUserWithEmailAndPassword(auth, email, senha);

        // Salvar nome no Firestore
        await setDoc(doc(db, "usuarios", cred.user.uid), {
            nome: nome,
            email: email
        });

        alert("Conta criada com sucesso!");
        window.location.href = "index.html";
    } catch (error) {
        alert("Erro ao criar conta: " + error.message);
    }
}

// ===== LOGIN =====
export async function login() {
    const email = document.getElementById("loginEmail").value;
    const senha = document.getElementById("loginSenha").value;

    try {
        await signInWithEmailAndPassword(auth, email, senha);

        window.location.href = "servicos.html";
    } catch (error) {
        alert("Erro ao fazer login: " + error.message);
    }
}

// ===== SESSÃO ATIVA =====
onAuthStateChanged(auth, async user => {
    if (user) {
        const ref = doc(db, "usuarios", user.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
            localStorage.setItem("nomeUser", snap.data().nome);
        }

        localStorage.setItem("emailUser", user.email);
    }
});

// ===== LOGOUT =====
export async function logout() {
    try {
        await signOut(auth);
        localStorage.clear();
        window.location.href = "index.html";
    } catch (error) {
        alert("Erro ao sair: " + error.message);
    }
}

// ===== SOLICITAR SERVIÇO =====
export async function solicitarServico() {
    const user = auth.currentUser;
    if (!user) {
        alert("Você precisa estar logado para solicitar um serviço.");
        return;
    }

    const tipo = document.getElementById("servicoSelecionado").value;

    try {
        await addDoc(collection(db, "pedidos"), {
            nome: localStorage.getItem("nomeUser"),
            email: user.email,
            servico: tipo,
            status: "pendente",
            criadoEm: serverTimestamp()
        });

        window.location.href = "servico-solicitado.html";

    } catch (error) {
        alert("Erro ao solicitar serviço: " + error.message);
    }
}

window.login = login;
window.cadastrar = cadastrar;
window.logout = logout;
window.solicitarServico = solicitarServico;
