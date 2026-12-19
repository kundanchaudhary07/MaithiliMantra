const annual={
'0803':'Mauna Panchami','0815':'Madhushravani Vrat • Independence Day','0817':'Nag Panchami','0828':'Raksha Bandhan','0904':'Krishna Janmashtami','0914':'Hartalika Teej • Chauth Chandra','0917':'Vishwakarma Puja','0923':'Indra Puja begins','0925':'Anant Chaturdashi','0926':'Agastya Arghya','0927':'Pitru Paksha begins','1002':'Gandhi Jayanti','1003':'Jitiya Vrat','1010':'Pitru Paksha ends','1011':'Kalash Sthapana','1016':'Bel Nauti','1018':'Nisha Puja • Maha Ashtami','1020':'Maha Navami','1021':'Vijayadashami','1025':'Kojagara','1106':'Dhanteras','1108':'Diwali • Kali Puja','1109':'Somvati Amavasya','1111':'Bhai Dooj • Chitragupta Puja','1115':'Chhath Puja','1116':'Sama Puja begins','1118':'Akshaya Navami','1120':'Devotthan Ekadashi','1122':'Ravi Vrat begins','1124':'Sama Visarjan • Kartik Purnima','1129':'Beed Panchami','1214':'Vivah Panchami','1220':'Gita Jayanti','0105':'Dashatara begins','0115':'Makar Sankranti • Dashatara ends','0126':'Republic Day','0204':'Narak Nivaran Vrat','0206':'Mauni Amavasya','0211':'Saraswati Puja','0213':'Achala Saptami','0306':'Maha Shivaratri','0308':'Somvati Amavasya','0321':'Holika Dahan','0322':'Holi','0407':'Chaitra Navratri begins','0412':'Chaiti Chhath','0414':'Satuani','0415':'Ram Navami • Jur Sital','0416':'Chaitra Vijayadashami','0501':'Ravi Vrat ends','0509':'Akshaya Tritiya','0514':'Janaki Navami','0604':'Vat Savitri','0613':'Ganga Dussehra','0705':'Jagannath Rath Yatra','0714':'Harishayan Ekadashi','0718':'Guru Purnima'}
const rites=[
['Vivah','विवाह','11:22,25,26,30 12:4,6,9,10,11,14 1:18,24,28,29,31 2:7,10,11,15,21,22,24,25,28 3:1,3,4,10,11 4:16,21,23,25,28,29 5:2,3,7,9,13,17,20,21,23,24,26,27,30,31 6:2,4,9,10,13,14,18,23,24 7:1,2,7,8,9'],
['Griha Pravesh','गृहप्रवेश',''],
['Mundan','मुण्डन','11:26 12:14 1:20,27 2:8,11,18,19,22,25 3:10,11 5:12,17,21 6:7,14,21,23,24 7:5,12'],
['Upanayan','उपनयन','2:9,11,16,17 3:17,18 4:11 5:10 6:7,9,13,14 7:6,8'],
['Dwiragaman','द्विरागमन','11:22,25,26,29 12:9,10,11,13,14 2:15,17,18,19,22,24,25 3:10,11 4:18,19,21,23,25,26 5:9,10,11'],
['Purchases','खरीदारी','']]
rites.splice(5,0,['Griharambh','गृहारम्भ',''],['Deva Pratishtha','देवादि प्रतिष्ठा',''])
const conflicts={
'0912':'Chauth Chandra · 12 Sep in the table, 14 Sep in the index.',
'0915':'Vishwakarma Puja · 15 Sep in the table, 17 Sep in the index.',
'0922':'Agastya Arghya · 22 Sep in the table, 26 Sep in the index.',
'1017':'Nisha Puja · 17 Oct in the table, 18 Oct in the index.',
'1110':'Ravi Vrat · 10 Nov in the table, 22 Nov in the index.',
'0110':'Dashatara ends · 10 Jan in the table, 15 Jan in the index.',
'0409':'Jur Sital · 9 Apr in the table, 15 Apr in the index.',
'0713':'Rath Yatra · 13 Jul in the table, 5 Jul in the index.'}
for(let [a,b] of Object.entries({'0914':'0912','0917':'0915','0926':'0922','1018':'1017','1122':'1110','0115':'0110','0415':'0409','0705':'0713'}))conflicts[a]=conflicts[b]

export { annual, rites, conflicts };
