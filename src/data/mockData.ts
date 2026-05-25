export interface Resident {
  id: number;
  nom: string;
  prenom: string;
  age: number;
  chambre: string;
  photo: string;
  statut: "stable" | "surveillance" | "critique";
  dateEntree: string;
  pathologie: string;
}

export interface Employe {
  id: number;
  nom: string;
  prenom: string;
  role: string;
  photo: string;
  enService: boolean;
}

export interface Soin {
  id: number;
  residentId: number;
  residentNom: string;
  type: string;
  heure: string;
  statut: "effectue" | "en_cours" | "planifie";
  employe: string;
}

export const residents: Resident[] = [
  { id: 1, nom: "Dupont", prenom: "Marie", age: 84, chambre: "101A", photo: "https://images.unsplash.com/photo-1566616213894-2d4e1baee5d8?w=150&h=150&fit=crop&crop=face", statut: "stable", dateEntree: "2023-03-15", pathologie: "Arthrose" },
  { id: 2, nom: "Martin", prenom: "Jean", age: 79, chambre: "102B", photo: "https://images.unsplash.com/photo-1559526323-cb2f2fe2591b?w=150&h=150&fit=crop&crop=face", statut: "surveillance", dateEntree: "2022-11-20", pathologie: "Diabete type 2" },
  { id: 3, nom: "Bernard", prenom: "Suzanne", age: 91, chambre: "103A", photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&h=150&fit=crop&crop=face", statut: "stable", dateEntree: "2021-06-10", pathologie: "Hypertension" },
  { id: 4, nom: "Petit", prenom: "Robert", age: 87, chambre: "104C", photo: "https://images.unsplash.com/photo-1442458370899-ae20e367c5d8?w=150&h=150&fit=crop&crop=face", statut: "critique", dateEntree: "2024-01-05", pathologie: "Alzheimer" },
  { id: 5, nom: "Moreau", prenom: "Colette", age: 76, chambre: "105B", photo: "https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?w=150&h=150&fit=crop&crop=face", statut: "stable", dateEntree: "2023-08-22", pathologie: "Osteoporose" },
  { id: 6, nom: "Leroy", prenom: "Henri", age: 82, chambre: "106A", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face", statut: "stable", dateEntree: "2022-04-18", pathologie: "Parkinson" },
  { id: 7, nom: "Roux", prenom: "Marguerite", age: 88, chambre: "107B", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face", statut: "surveillance", dateEntree: "2023-12-01", pathologie: "Insuffisance cardiaque" },
  { id: 8, nom: "Fournier", prenom: "Paul", age: 93, chambre: "108A", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face", statut: "stable", dateEntree: "2020-09-14", pathologie: "BPCO" },
];

export const employes: Employe[] = [
  { id: 1, nom: "Blanc", prenom: "Sophie", role: "Infirmiere", photo: "https://images.unsplash.com/photo-1594824476967-48c8b964ac31?w=100&h=100&fit=crop&crop=face", enService: true },
  { id: 2, nom: "Garcia", prenom: "Thomas", role: "Medecin", photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face", enService: true },
  { id: 3, nom: "Lemoine", prenom: "Claire", role: "Aide-soignante", photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face", enService: true },
  { id: 4, nom: "Duval", prenom: "Marc", role: "Kinesitherapeute", photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop&crop=face", enService: false },
  { id: 5, nom: "Perrin", prenom: "Julie", role: "Psychologue", photo: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=100&h=100&fit=crop&crop=face", enService: true },
  { id: 6, nom: "Simon", prenom: "Lucas", role: "Aide-soignant", photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=100&h=100&fit=crop&crop=face", enService: false },
];

export const soinsAujourdhui: Soin[] = [
  { id: 1, residentId: 1, residentNom: "Marie Dupont", type: "Prise de tension", heure: "08:00", statut: "effectue", employe: "Sophie Blanc" },
  { id: 2, residentId: 2, residentNom: "Jean Martin", type: "Injection insuline", heure: "08:30", statut: "effectue", employe: "Sophie Blanc" },
  { id: 3, residentId: 4, residentNom: "Robert Petit", type: "Stimulation cognitive", heure: "09:00", statut: "effectue", employe: "Julie Perrin" },
  { id: 4, residentId: 3, residentNom: "Suzanne Bernard", type: "Medicaments matin", heure: "09:30", statut: "en_cours", employe: "Claire Lemoine" },
  { id: 5, residentId: 7, residentNom: "Marguerite Roux", type: "ECG de controle", heure: "10:00", statut: "planifie", employe: "Thomas Garcia" },
  { id: 6, residentId: 5, residentNom: "Colette Moreau", type: "Seance kinesitherapie", heure: "10:30", statut: "planifie", employe: "Marc Duval" },
  { id: 7, residentId: 6, residentNom: "Henri Leroy", type: "Exercices motricite", heure: "11:00", statut: "planifie", employe: "Marc Duval" },
  { id: 8, residentId: 8, residentNom: "Paul Fournier", type: "Medicaments midi", heure: "12:00", statut: "planifie", employe: "Claire Lemoine" },
  { id: 9, residentId: 1, residentNom: "Marie Dupont", type: "Pansement genou", heure: "14:00", statut: "planifie", employe: "Sophie Blanc" },
  { id: 10, residentId: 2, residentNom: "Jean Martin", type: "Glycemie", heure: "16:00", statut: "planifie", employe: "Sophie Blanc" },
];

export const activiteSemaine = [
  { jour: "Lun", soins: 42, visites: 12, incidents: 1 },
  { jour: "Mar", soins: 38, visites: 8, incidents: 0 },
  { jour: "Mer", soins: 45, visites: 15, incidents: 2 },
  { jour: "Jeu", soins: 40, visites: 10, incidents: 0 },
  { jour: "Ven", soins: 44, visites: 14, incidents: 1 },
  { jour: "Sam", soins: 35, visites: 20, incidents: 0 },
  { jour: "Dim", soins: 30, visites: 18, incidents: 0 },
];

export const repartitionPathologies = [
  { name: "Alzheimer", value: 15, color: "#5FA8D3" },
  { name: "Parkinson", value: 10, color: "#62C370" },
  { name: "Diabete", value: 12, color: "#E6E6FA" },
  { name: "Cardiaque", value: 8, color: "#F4A261" },
  { name: "Respiratoire", value: 7, color: "#98FF98" },
  { name: "Arthrose", value: 18, color: "#DDA0DD" },
  { name: "Autre", value: 10, color: "#ADD8E6" },
];

export const occupationMensuelle = [
  { mois: "Jan", taux: 92 },
  { mois: "Fev", taux: 94 },
  { mois: "Mar", taux: 91 },
  { mois: "Avr", taux: 95 },
  { mois: "Mai", taux: 97 },
  { mois: "Jun", taux: 96 },
  { mois: "Jul", taux: 93 },
  { mois: "Aou", taux: 90 },
  { mois: "Sep", taux: 94 },
  { mois: "Oct", taux: 96 },
  { mois: "Nov", taux: 98 },
  { mois: "Dec", taux: 95 },
];

export const statsGlobales = {
  totalResidents: 80,
  capaciteMax: 85,
  personnelActif: 24,
  personnelTotal: 32,
  soinsPrevus: 156,
  soinsEffectues: 98,
  tauxOccupation: 94,
  alertes: 3,
  visitesPrevues: 12,
  satisfactionFamilles: 4.6,
};
