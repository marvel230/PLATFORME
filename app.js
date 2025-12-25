
const API = "http://localhost:3000/api";

function login(){
fetch(API+'/auth/login',{method:'POST'}).then(()=>{
document.getElementById('login').classList.add('hidden');
document.getElementById('plainte').classList.remove('hidden');
});
}

const commissariats=["Central Dakar","Médina","Parcelles","Guédiawaye"];
const select=document.getElementById("commissariat");
commissariats.forEach(c=>{
const o=document.createElement("option");
o.textContent=c;
select.appendChild(o);
});

function payerEtEnvoyer(){
fetch(API+'/paiement',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({amount:2500,method:'wave'})
}).then(r=>r.json()).then(d=>{
if(d.success) envoyerPlainte();
});
}

function envoyerPlainte(){
fetch(API+'/plaintes',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
name:name.value,
type:type.value,
commissariat:commissariat.value,
description:description.value
})
}).then(()=>alert("Plainte envoyée avec succès"));
}

const map=L.map('mapid').setView([14.6928,-17.4467],12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
