// 🔥 IMPORTS
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc,
  getDocs, 
  query, 
  orderBy, 
  where,
  updateDoc,
  deleteDoc,
  addDoc
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

// 🔥 CONFIG FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyDLfGXLy9I-L0lOd2B7e68vl7c_m7o4N_E",
  authDomain: "syncora-f164d.firebaseapp.com",
  projectId: "syncora-f164d",
  storageBucket: "syncora-f164d.firebasestorage.app",
  messagingSenderId: "603431581922",
  appId: "1:603431581922:web:62cd738e6e6d543dbdc6bb",
  measurementId: "G-EK1R34KBHC"
};

// 🔥 INICIALIZA
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

////////////////////////////////////////////////////
// 🔹 CRIAR FUNCIONÁRIO
////////////////////////////////////////////////////
window.criarUsuario = async function () {

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  if (!email || !senha) {
    alert("Preencha email e senha!");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
    const uid = userCredential.user.uid;

    await setDoc(doc(db, "users", uid), {
      email: email,
      criadoEm: new Date()
    });

    alert("Funcionário criado com sucesso!");
  } catch (error) {
    alert("Erro: " + error.message);
  }
};

////////////////////////////////////////////////////
// 🔎 BUSCAR UID PELO EMAIL
////////////////////////////////////////////////////
async function buscarUidPorEmail(email) {

  const q = query(
    collection(db, "users"),
    where("email", "==", email)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    alert("Usuário não encontrado!");
    return null;
  }

  return snapshot.docs[0].id;
}

////////////////////////////////////////////////////
// 🔹 CARREGAR OCORRÊNCIAS
////////////////////////////////////////////////////
window.carregarOcorrencias = async function () {

  const email = document.getElementById("emailBuscaOcorrencia").value;
  const uid = await buscarUidPorEmail(email);
  if (!uid) return;

  const lista = document.getElementById("listaOcorrencias");
  lista.innerHTML = "";

  const q = query(
    collection(db, "users", uid, "ocorrencias"),
    orderBy("data", "desc")
  );

  const snapshot = await getDocs(q);

  snapshot.forEach(docSnap => {

    const dados = docSnap.data();
    const dataFormatada = new Date(dados.data.seconds * 1000);

    lista.innerHTML += `
      <div>
        <strong>${dataFormatada.toLocaleDateString()}</strong><br>
        ${dados.motivo}
      </div>
      <hr>
    `;
  });
};

////////////////////////////////////////////////////
// 🔹 CARREGAR PONTOS
////////////////////////////////////////////////////
window.carregarPontos = async function () {

  const email = document.getElementById("emailBuscaPonto").value;
  const uid = await buscarUidPorEmail(email);
  if (!uid) return;

  const lista = document.getElementById("listaPontos");
  lista.innerHTML = "";

  const q = query(
    collection(db, "users", uid, "pontos"),
    orderBy("data", "desc")
  );

  const snapshot = await getDocs(q);

  snapshot.forEach(docSnap => {

    const dados = docSnap.data();
    const dataFormatada = new Date(dados.data.seconds * 1000);

    lista.innerHTML += `
      <div>
        <strong>${dataFormatada.toLocaleString()}</strong><br>
        Motivo: ${dados.motivo ? dados.motivo : "Registro normal"}
        <br><br>
        <button onclick="editarPonto('${uid}','${docSnap.id}')">Editar</button>
        <button onclick="deletarPonto('${uid}','${docSnap.id}')">Deletar</button>
      </div>
      <hr>
    `;
  });
};

////////////////////////////////////////////////////
// ➕ ADICIONAR PONTO MANUAL
////////////////////////////////////////////////////
window.adicionarPontoManual = async function() {

  const email = document.getElementById("emailBuscaPonto").value;
  const uid = await buscarUidPorEmail(email);
  if (!uid) return;

  const data = prompt("Digite a data (AAAA-MM-DDTHH:MM)");
  if (!data) return;

  const motivo = prompt("Digite o motivo (Ex: Abono, Ajuste manual)");
  if (!motivo) return;

  try {
    await addDoc(
      collection(db, "users", uid, "pontos"),
      {
        data: new Date(data),
        motivo: motivo,
        criadoPorAdmin: true,
        criadoEm: new Date()
      }
    );

    alert("Ponto manual adicionado!");
  } catch (error) {
    alert("Erro: " + error.message);
  }
};

////////////////////////////////////////////////////
// ✏️ EDITAR PONTO
////////////////////////////////////////////////////
window.editarPonto = async function(uid, pontoId) {

  const novaData = prompt("Digite nova data (AAAA-MM-DDTHH:MM)");
  if (!novaData) return;

  const motivo = prompt("Digite o motivo (Ex: Abono, Correção, Hora Extra)");
  if (!motivo) return;

  try {
    await updateDoc(
      doc(db, "users", uid, "pontos", pontoId),
      { 
        data: new Date(novaData),
        motivo: motivo,
        editadoPorAdmin: true,
        editadoEm: new Date()
      }
    );

    alert("Ponto atualizado!");
  } catch (error) {
    alert("Erro ao atualizar: " + error.message);
  }
};

////////////////////////////////////////////////////
// 🗑️ DELETAR PONTO
////////////////////////////////////////////////////
window.deletarPonto = async function(uid, pontoId) {

  if (!confirm("Tem certeza que deseja deletar este ponto?"))
    return;

  try {
    await deleteDoc(
      doc(db, "users", uid, "pontos", pontoId)
    );

    alert("Ponto deletado!");
  } catch (error) {
    alert("Erro ao deletar: " + error.message);
  }
};