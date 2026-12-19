// Regional references stay separate from the scanned daily tables and page 30.
import { L, dict } from './words.js'
import { $, days, keys, summary, go, period, date, icon, tr, num, wd, lm, ti, note, months, mn, periods, selected, caption } from './app.js'

export { additions, extraName, festName, festTerms, festKey, features, isEvent, agenda, monthSpot, gridTitle, eventText, stamp, festivalBooks, jumpDay, flipMonth }

const region={}, traditions={}, aliases={}, named={}, stamp=x=>x.id.slice(5).replace('-','')
const festivalBooks={
 I:['Ishaan Panchang','https://ishaanpanchang.com/en/festivals/'],
 G:['Bihar Gazette 2027','https://egazette.bihar.gov.in/GazettePrinting/GazettePublished/1280_2_2026.pdf'],
 C:['Bihar Tourism','https://tourism.bihar.gov.in/en/experiences/festivals-and-fairs/festivals/chhath-puja'],
 M:['Aaj Tak · Mithila','https://www.aajtak.in/india/bihar/story/makar-sankranti-2022-in-samastipur-darbhanga-and-madhubani-of-mithilanchal-consumption-of-more-than-300-tonnes-of-curd-ntc-1392800-2022-01-14'],
 P:['Drik Panchang','https://www.drikpanchang.com/festivals/vasant-panchami/vasant-panchami-puja-date-time.html?geoname-id=1262330'],
 V:['DD News','https://ddnews.gov.in/vivah-panchami-the-immortal-tale-of-the-wedding-of-ram-and-janaki-still-resonates-in-every-corner-of-mithila/'],
 T:['Prabhat Khabar','https://www.prabhatkhabar.com/state/bihar/madhubani/chauth-chandra-2026-september-14-mithila-puja-significance']
}
for(let row of `0803|Madhushravani · opening|मधुश्रावणी आरम्भ
0811 0909 1008 1107 1207 0105 0204 0405 0504 0603 0702|Masik Shivaratri|मासिक शिवरात्रि
0816 1014 1213 0111 0210 0312 0410 0509 0608 0707|Vinayaka Chaturthi|विनायक चतुर्थी
0802 0831 1029 1127 1227 0125 0224 0325 0424 0523|Sankashti Chaturthi|संकष्टी चतुर्थी
0929 0622|Angaraki Chaturthi|अंगारकी चतुर्थी
0817|Simha Sankranti|सिंह संक्रान्ति
0826|Milad-un-Nabi|मिलाद-उन-नबी
0914|Ganesh Chaturthi|गणेश चतुर्थी
0917|Kanya Sankranti|कन्या संक्रान्ति
1010|Shani Amavasya|शनि अमावस्या
1018|Tula Sankranti|तुला संक्रान्ति
1025|Sharad Purnima|शरद पूर्णिमा
1029|Karva Chauth|करवा चौथ
1108|Naraka Chaturdashi|नरक चतुर्दशी
1109|Govardhan Puja|गोवर्धन पूजा
1117|Vrishchika Sankranti|वृश्चिक संक्रान्ति
1124|Dev Deepawali • Guru Nanak Jayanti|देव दीपावली • गुरु नानक जयन्ती
1216|Dhanu Sankranti • Kharmas begins|धनु संक्रान्ति • खरमास आरम्भ
1225|Christmas|क्रिसमस
0101|New Year’s Day|नव वर्ष|G
0114|Lohri|लोहड़ी
0115|Guru Gobind Singh Jayanti|गुरु गोबिन्द सिंह जयन्ती|G
0124|Karpoori Thakur Jayanti • Shab-e-Barat|कर्पूरी ठाकुर जयन्ती • शब-ए-बरात|G
0206|Shani Amavasya|शनि अमावस्या
0213|Kumbha Sankranti • Ratha Saptami|कुम्भ संक्रान्ति • रथ सप्तमी
0220|Sant Ravidas Jayanti|सन्त रविदास जयन्ती|G
0305|Last Friday of Ramadan|रमज़ान का अन्तिम जुमा|G
0310|Eid al-Fitr|ईद-उल-फ़ित्र|G
0315|Meena Sankranti • Kharmas begins|मीन संक्रान्ति • खरमास आरम्भ
0316|Holashtak begins|होलाष्टक आरम्भ
0322|Bihar Diwas • Holika Dahan (state list)|बिहार दिवस • होलिका दहन (राज्य सूची)|G
0323 0324|Holi holiday in Bihar|बिहार में होली अवकाश|G
0326|Good Friday|गुड फ्राइडे|G
0327|Rang Panchami|रंग पंचमी
0407|Vikram New Year|विक्रम नव संवत्सर
0410|Chaiti Chhath · Nahay Khay|चैती छठ • नहाय खाय
0414|Ambedkar Jayanti • Ashoka Ashtami|अम्बेडकर जयन्ती • अशोक अष्टमी|G
0419|Mahavir Jayanti|महावीर जयन्ती|G
0420|Chaitra Hanuman Jayanti|चैत्र हनुमान जयन्ती
0423|Veer Kunwar Singh Jayanti|वीर कुँवर सिंह जयन्ती|G
0515|Vrishabha Sankranti|वृषभ संक्रान्ति
0517|Eid al-Adha|ईद-उल-अज़हा|G
0520|Buddha Purnima|बुद्ध पूर्णिमा|G
0616|Muharram · Ashura|मुहर्रम • आशूरा|G
0616|Mithuna Sankranti|मिथुन संक्रान्ति
0618|Kabir Jayanti • Anugrah Narayan Sinha Jayanti|कबीर जयन्ती • अनुग्रह नारायण सिन्हा जयन्ती|G
0717|Karka Sankranti|कर्क संक्रान्ति`.split('\n')){
 const [dates,en,dev,key='I']=row.split('|')
 for(let k of dates.split(' '))(region[k]??=[]).push({en,dev,key})
}
for(let row of `0802|Madhushravani Puja|मधुश्रावणी पूजा|madhusravani
0803|Mauna Panchami|मौना पंचमी|mauna panchmi
0815|Madhushravani|मधुश्रावणी|madhusravani madhu shravani
0817|Nag Panchami|नाग पंचमी
0819|Sheetala Puja|शीतला पूजा
0828|Raksha Bandhan|रक्षाबंधन|rakhi राखी
0831|Bahula Puja|बहुला पूजा
0902|Haladhar Shashthi|हलधर षष्ठी
0904|Janmashtami|जन्माष्टमी|krishnashtami
0914|Chaurchan • Teej|चौरचन • तीज|chaurachan chauth chand chauthchandra chourchan चौठ चंद्र चौथ चांद चौरचन
0917|Vishwakarma Puja|विश्वकर्मा पूजा
0919|Radhashtami|राधाष्टमी
0923|Indra Puja|इन्द्र पूजा
0924|Ganesh Visarjan|गणेश विसर्जन
0925|Anant Chaturdashi|अनन्त चतुर्दशी
0927|Pitru Paksha|पितृपक्ष|pitra paksh shraddha श्राद्ध
1002|Othgan|ओठगन|jitiya
1003|Jitiya|जितिया|jiutiya jivitputrika जीवित्पुत्रिका
1004|Jitiya Parana|जितिया पारण
1011|Sharad Navratri|शारदीय नवरात्रि|durga puja दुर्गा पूजा
1016|Bel Nauti|बेलनौती
1018|Maha Ashtami|महाष्टमी|durga puja दुर्गा पूजा
1020|Maha Navami|महानवमी|durga puja दुर्गा पूजा
1021|Vijayadashami|विजयादशमी|dussehra dashain दशहरा
1025|Kojagara|कोजागरा|kojagrat kojagra कोजगरा
1101|Hanuman Jayanti|हनुमान जयन्ती
1106|Dhanteras|धनतेरस
1108|Diwali|दीपावली|dipawali दिवाली
1111|Bhai Dooj|भातृद्वितीया|bhai tika bhardutiya भरदुतिया भाई दूज
1113|Chhath · Nahay Khay|छठ • नहाय खाय|chhath छठ
1114|Chhath · Kharna|छठ • खरना|lohanda
1115|Chhath Puja|छठ पूजा|sandhya arghya संध्या अर्घ्य
1116|Usha Arghya • Sama-Chakeva|उषा अर्घ्य • सामा चकेवा|chhath sama chakeba सामा चकेबा छठ
1118|Akshaya Navami|अक्षय नवमी
1120|Devotthan Ekadashi|देवोत्थान एकादशी|dev uthani
1122|Vidyapati Smriti|विद्यापति स्मृति
1124|Sama Visarjan|सामा विसर्जन|sama chakeva sama chakeba सामा चकेवा
1125 1126|Navanna|नवान्न
1201|Kalabhairav Ashtami|कालभैरवाष्टमी
1214|Vivah Panchami|विवाह पंचमी|vivah panchmi ram janaki
1220|Gita Jayanti|गीता जयन्ती|geeta jayanti
0115|Makar Sankranti|मकर संक्रांति|makar sakranti makarsankranti til sakraat til sakrat tila sankranti khichdi तिला संक्रांति तिल संक्रांति तिलासंक्रांति खिचड़ी तिल सकरात मकर संक्रान्ति
0204|Narak Nivaran|नरक निवारण
0206|Mauni Amavasya|मौनी अमावस्या
0207|Shishir Navratri|शिशिर नवरात्रि|gupt navratri
0211|Saraswati Puja|सरस्वती पूजा|sarasvati saraswathi sarawati puja saraswati pooja basant panchami vasant panchmi बसंत पंचमी वसंत पंचमी श्री पंचमी
0213|Achala Saptami|अचला सप्तमी
0214|Bhishma Ashtami|भीष्माष्टमी
0220|Magh Purnima|माघ पूर्णिमा
0306|Maha Shivaratri|महाशिवरात्रि|shivratri
0309 0313|Janakpur Parikrama|जनकपुर परिक्रमा
0321|Holika Dahan|होलिका दहन
0322|Holi|होली|phaguwa फगुआ
0407|Chaitra Navratri|चैत्र नवरात्रि
0411|Chaiti Chhath · Kharna|चैती छठ • खरना
0412|Chaiti Chhath|चैती छठ
0413|Chaiti Chhath · Usha Arghya|चैती छठ • उषा अर्घ्य
0414|Satuani|सतुआइन|satuain satuan satua सतुआनी
0415|Jur Sital • Ram Navami|जुड़ शीतल • राम नवमी|jur sheetal jud sheetal jud shital mithila new year जूड़ शीतल मिथिला नववर्ष जुड़ शीतल
0509|Akshaya Tritiya|अक्षय तृतीया
0514|Janaki Navami|जानकी नवमी|sita navami janki navmi सीता नवमी
0519|Buddha Jayanti|बुद्ध जयन्ती
0604|Vat Savitri|वट सावित्री|batsavitri बरसाइत barsait
0613|Ganga Dussehra|गंगा दशहरा
0614 0615|Nirjala Ekadashi|निर्जला एकादशी
0702 0709|Saurath Sabha|सौराठ सभा|sourath sabha
0705|Rath Yatra|रथ यात्रा
0714|Harishayan Ekadashi|हरिशयन एकादशी|devshayani
0718|Guru Purnima|गुरु पूर्णिमा`.split('\n')){
 let [dates,en,dev,extra='']=row.split('|')
 for(let k of dates.split(' ')){named[k]=[en,dev];aliases[k]=extra}
}
for(const row of `0802 0803 0815|madhushravani/2026|Newlywed women worship Gauri and the serpent deities with flowers. The book marks the start on 2 August. The Darbhanga calendar gives 3–15 August.|नवविवाहिताएँ फूलों से गौरी और नाग देवता की पूजा करती हैं। पुस्तक में आरम्भ २ अगस्त और दरभंगा की सूची में ३–१५ अगस्त है।|नवविवाहिता फूल सँ गौरी आ नाग देवताक पूजा करैत छथि। पोथीमे आरम्भ २ अगस्त, दरभंगाक सूचीमे ३–१५ अगस्त अछि।|नववध्वः पुष्पैः गौरीं नागदेवताश्च पूजयन्ति। पुस्तके आरम्भः अगस्तमासस्य द्वितीये दिने, दरभङ्गासूच्यां तृतीयाद् दिनात् पञ्चदशं यावत्।
0914|T|On Chaurchan, families worship the moon and pray for their household’s well-being. Hartalika Teej falls on the same date in the index.|चौरचन पर परिवार चन्द्रमा की पूजा कर सुख-समृद्धि की कामना करते हैं। सूची में इसी दिन हरितालिका तीज है।|चौरचनमे परिवार चानक पूजा कऽ घरक मंगल कामना करैत अछि। सूचीमे एहि दिन तीज सेहो अछि।|चन्द्रपूजायां परिवाराः मङ्गलं प्रार्थयन्ते। सूच्याम् अस्मिन्नेव दिने हरितालिकाव्रतम्।
1002 1003 1004|jitiya/2026|Jitiya is observed for children’s well-being. The daily table lists Othgan on 2 October, the fast on 3 October and Parana on 4 October.|सन्तान के कल्याण के लिए जितिया मनाते हैं। २ अक्टूबर को ओठगन, ३ को व्रत और ४ को पारण है।|सन्तानक मंगल लेल जितिया मनाओल जाइत अछि। २ अक्टूबर ओठगन, ३ व्रत आ ४ पारण अछि।|सन्तानकल्याणाय जीवित्पुत्रिकाव्रतम्। अक्टोबरमासे द्वितीये दिने ओठगनम्, तृतीये व्रतं चतुर्थे पारणम्।
1025|sharad-purnima/2026|Kojagara is the Sharad Purnima celebration. The daily entry marks Lakshmi worship and the full-moon fast.|कोजागरा शरद पूर्णिमा का पर्व है। इस दिन लक्ष्मी पूजा और पूर्णिमा व्रत दर्ज हैं।|शरद पूर्णिमाक पाबनि कोजागरा थिक। एहि दिन लक्ष्मी पूजा आ पूर्णिमा व्रत अछि।|कोजागरपर्व शरदः पूर्णिमायां भवति। लक्ष्मीपूजनं पूर्णिमाव्रतं च निर्दिष्टम्।
1113 1114 1115 1116 0410 0411 0412 0413|C|Chhath spans four days. Nahay Khay is followed by Kharna, an offering to the setting sun and a final offering at sunrise.|छठ चार दिन का पर्व है। नहाय-खाय और खरना के बाद अस्ताचल सूर्य को अर्घ्य देते हैं। अगली सुबह उगते सूर्य को अर्घ्य देते हैं।|छठ चारि दिनक पाबनि थिक। नहाय-खाय आ खरनाक बाद डूबैत सूर्य केँ अर्घ्य देल जाइत अछि। भोरमे उगैत सूर्य केँ अर्घ्य देल जाइत अछि।|षष्ठीपर्व चतुर्दिनात्मकम्। स्नानभोजनखरनानन्तरम् अस्तं गच्छते सूर्याय, प्रातः उदयते सूर्याय च अर्घ्यं दीयते।
1116 1124|sama-chakeva/2026|Sama-Chakeva celebrates the bond between sisters and brothers through folk songs and clay figures. It runs from 16 November to Kartik Purnima on 24 November.|सामा-चकेवा भाई-बहन का पर्व है। मिट्टी की आकृतियाँ और लोकगीत इसकी पहचान हैं। १६ नवम्बर से २४ नवम्बर, कार्तिक पूर्णिमा तक।|सामा-चकेवा भाय-बहिनक पाबनि थिक। माटिक सामा आ लोकगीत एकर चिन्हारी थिक। १६ सँ २४ नवम्बर, कार्तिक पूर्णिमा धरि।|भगिनीभ्रातृस्नेहस्य पर्व सामाचकेवा। मृण्मयप्रतिमाः लोकगीतानि च अस्य वैशिष्ट्यम्। नवम्बरमासस्य षोडशदिनात् चतुर्विंशतिदिनं यावत्।
1214|V|Mithila commemorates the wedding of Sita and Rama with wedding songs and celebrations in Janakpur.|मिथिला में सीता और राम के विवाह की स्मृति में विवाह गीत गाए जाते हैं। जनकपुर में विशेष उत्सव होता है।|सीता आ रामक विवाहक स्मृतिमे मिथिलामे विवाह गीत गाओल जाइत अछि। जनकपुरमे विशेष उत्सव होइत अछि।|सीतारामयोर्विवाहस्मरणार्थं मिथिलायां विवाहगीतानि गीयन्ते। जनकपुरे विशेषोत्सवः भवति।
0115|M|Also called Til Sakraat in Mithila. Families share dahi-chura, flattened rice with curd. The Panchang also marks the start of Magh bathing.|मिथिला में इसे तिल संक्रांति भी कहते हैं। परिवार में दही-चूड़ा खाने की परम्परा है। पंचांग में माघ स्नान का आरम्भ भी है।|मिथिलामे एकरा तिला सकराति सेहो कहल जाइत अछि। घर-परिवारमे दही-चूड़ा खाइत छथि। एहि दिन माघ स्नानक आरम्भ सेहो अछि।|मिथिलायां तिलसङ्क्रान्तिरित्यपि नाम। दध्ना सह पृथुकसेवनस्य परम्परास्ति। अस्मिन् दिने माघस्नानारम्भः अपि निर्दिष्टः।
0211|P|Vasant Panchami, also called Basant Panchami, honours Saraswati, goddess of learning, music and the arts. The book places it on Magh Shukla Panchami.|वसंत पंचमी पर विद्या, संगीत और कला की देवी सरस्वती की पूजा होती है। तिथि माघ शुक्ल पंचमी है।|बसन्त पंचमीमे विद्या, संगीत आ कलाक देवी सरस्वतीक पूजा होइत अछि। तिथि माघ शुक्ल पंचमी अछि।|माघशुक्लपञ्चम्यां वसन्तपञ्चमीपर्वणि विद्यायाः सङ्गीतस्य कलानां च देवी सरस्वती पूज्यते।
0415|jur-sital/2027|Jur Sital marks the Mithila New Year. Elders bless younger relatives with cool water and families water their plants.|जुड़ शीतल मिथिला का नववर्ष है। बड़े ठंडे पानी से छोटों को आशीर्वाद देते हैं और पेड़-पौधों को सींचते हैं।|जुड़ शीतल मिथिलाक नव वर्ष थिक। पैघ लोक छोटक माथ पर शीतल जल दऽ आशीर्वाद दैत छथि। गाछ-बिरिछमे पानि देल जाइत अछि।|जुडशीतलपर्व मिथिलायाः नववर्षारम्भः। ज्येष्ठाः शीतलजलेन कनिष्ठान् आशिषा योजयन्ति। वृक्षाः सिच्यन्ते।`.split('\n')){
 const [dates,ref,...lines]=row.split('|')
 for(let k of dates.split(' '))(traditions[k]??=[]).push({ref,lines})
}
Object.assign(dict,{
 monthEvents:['Festivals & fasts','पर्व और व्रत','पाबनि आ व्रत','पर्वाणि व्रतानि च'],
 localInfo:['In Mithila','मिथिला की परम्परा','मिथिलाक परम्परा','मिथिलायाः परम्परा'],
 regional:['Other calendar entries','अन्य कैलेंडर के पर्व','आन सूचीमे देल पाबनि','अन्यसूचीषु पर्वाणि'],
 monthList:['Month list','मासिक सूची','मासक सूची','माससूची'],
 moreDays:['Show all dates','सभी तारीखें देखें','सभ दिन देखू','सर्वाणि दिनानि पश्यतु'],
 lessDays:['Show highlights','प्रमुख पर्व देखें','मुख्य पाबनि देखू','मुख्यपर्वाणि पश्यतु'],
 compare:['The sources give different dates. Check your family’s tradition.','अलग स्रोतों में तिथियाँ भिन्न हैं। अपनी पारिवारिक परम्परा जाँचें।','स्रोत सभमे दिन भिन्न अछि। अपन पारिवारिक परम्परा देखू।','स्रोतस्सु दिनभेदः अस्ति। कुलपरम्पराम् अनुसरतु।'],
 moonDate:['Date subject to moon sighting.','तारीख चाँद दिखने पर निर्भर है।','दिन चान देखला पर निर्भर अछि।','दिनं चन्द्रदर्शनाधीनम्।'],
 also:['Other dates','अन्य तिथियाँ','आन दिन','अन्यदिनानि'],
 allFest:['Festivals & fasts','पर्व एवं व्रत','पाबनि आ व्रत','पर्वाणि व्रतानि च']
})
const alsoDates={'0802':'0803','0803':'0802','1109':'1102','1102':'1109','0321':'0322','0322':'0321 0323','0323':'0322','0324':'0322','0519':'0520','0520':'0519','0501':'0511','0511':'0501','0912':'0914','0914':'0912','0915':'0917','0917':'0915','1017':'1018','1018':'1017','0409':'0415','0415':'0409','0713':'0705','0705':'0713','0110':'0115','0115':'0110'}
const additions=x=>region[stamp(x)]||[],extraName=x=>additions(x).map(z=>L?z.dev:z.en).join(' • ')
const festName=x=>named[stamp(x)]?.[L?1:0]||summary(x).split(' • ')[0]||extraName(x).split(' • ')[0]||''
const festKey=s=>s.normalize('NFKC').toLowerCase().replace(/[\s·•.,–-]/g,'').replace(/ं/g,'न्')
const festTerms=x=>[aliases[stamp(x)],...(named[stamp(x)]||[]),...additions(x).flatMap(r=>[r.en,r.dev])].filter(Boolean)
function refLink(x,k){
 let [name,href]=festivalBooks[k]||festivalBooks.I
 if(k==='I')href+=x.id.slice(0,4)+'/'
 else if(!festivalBooks[k])href+=k+'/'
 return `<a class="ref" href="${href}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`
}
function features(x){
 let k=stamp(x),articles=traditions[k]||[],more=additions(x)
 const other=alsoDates[k]?.split(' ').map(code=>keys.find(i=>stamp(days[i])===code)).filter(Boolean)
 return rangeInfo(x)+(articles.length?`<div class="customs"><h4>${tr('localInfo')}</h4>${articles.map(a=>'<p>'+a.lines[L]+' '+refLink(x,a.ref)+'</p>').join('')}</div>`:'')+
 (more.length?`<div class="customs"><h4>${tr('regional')}</h4>${more.map(r=>'<p>'+(L?r.dev:r.en)+' '+refLink(x,r.key)+'</p>').join('')}${['0826','0124','0305','0310','0517','0616'].includes(k)?'<small>'+tr('moonDate')+'</small>':''}</div>`:'')+
 (other?`<div class="warning">${['0115','0110'].includes(k)?tr('dashNote'):tr('compare')}<br>${tr('also')} · ${other.map(id=>`<button class="link" onclick="jumpDay('${id}')">${date(days[id])}</button>`).join(' · ')}</div>`:'')
}
let collapsedMonth=''
function isEvent(x){return !!(festName(x)||x.f||x.v||/दशतार|अर्घ्य|अष्टमी|षष्ठी|तर्पण|पूजन|शयन|दशमी|विसर्जन|खरना|अवतार|शीतल|नवमी|स्नान|संक्रान्ति|कुशोत्पाटन|परिक्रमा|सप्तमी|आरम्भ|अन्नकूट|धारण|ऋषि|नववर्ष|बन्धन|बन्ध|प्रवेश|नवान्न|अष्टका|द्वादशी|मन्वादि|तृतीया|अष्टक|एकादशी/.test(x.notes))}
function jumpDay(id){
 go(id,true)
 if(innerWidth>850)document.querySelector('.layout').scrollIntoView({block:'start'})
}
function monthEntries(m){return keys.filter(k=>k.startsWith(m)&&isEvent(days[k])).map(k=>days[k])}
function flipMonth(){
 collapsedMonth=collapsedMonth===period()?'':period()
 $('agenda').outerHTML=agenda(period())
 if(collapsedMonth)$('agenda').scrollIntoView({block:'start'})
}
function agenda(m){
 let all=monthEntries(m),focus=all.filter(x=>named[stamp(x)]||x.summary),expanded=m!==collapsedMonth||!focus.length||focus.length===all.length
 let visible=expanded?all:focus
 if(!all.length)return ''
 return `<section id="agenda" class="card"><div class="agendaHead"><h2>${icon('Festivals')}${tr('monthEvents')}</h2><span>${caption(m)}</span></div>${focus.length&&all.length>focus.length?`<button class="toggleDates" aria-expanded="${expanded}" onclick="flipMonth()">${expanded?tr('lessDays'):tr('moreDays')+' ('+num(all.length)+')'} ${icon('down')}</button>`:''}<div class="dates">${visible.map(x=>{
 let title=festName(x)||note(x).split(/ • | । /).find(a=>/fast|व्रत|puja|पूजा|Ekadashi|एकादशी|Purnima|पूर्णिमा/i.test(a))||note(x).split(/ • | । /)[0],rest=[summary(x),extraName(x),note(x)].flatMap(t=>t.split(/ • | । /)).filter(s=>s&&!festKey(title).includes(festKey(s))&&!/Bhadra (ends|begins)|भद्रा समाप्ति|भद्रारम्भ|^Sun in |travel|यात्रा$|^Start of month|^End of month|मासान्त|मासादि/.test(s))
 return `<button class="listed ${x.id===selected?'picked':''}" onclick="jumpDay('${x.id}')"><span class="dateblock">${num(x.d.getUTCDate())}<small>${L?'रवि सोम मंगल बुध गुरु शुक्र शनि'.split(' ')[x.d.getUTCDay()]:wd(x.d.getUTCDay()).slice(0,3)}</small></span><span class="events"><b>${title}</b><small>${[...new Set(rest)].join(' · ')||lm(x.month)+' · '+ti(x)}</small>${!['0115','0110'].includes(stamp(x))&&(alsoDates[stamp(x)]||x.warning&&x.warning!==' Check ceremony dates. Page 2 and the daily table differ.')?'<em>'+tr('verify')+'</em>':''}</span>${icon('right')}</button>`
 }).join('')}</div></section>`
}
function gridTitle(x){
 let s=festName(x)
 if(!s)return ''
 let short=s.split(' • ')[0]
 return `<span class="grid-event" title="${s}">${short}</span>`
}
const spotlights=['0730','0815 0828','0904 0914','1003 1025','1108 1115','1214 1220','0115 0126','0211 0220','0306 0322','0412 0415','0514 0520','0604 0613','0702 0718']
function monthSpot(m){
 const codes=spotlights[periods.indexOf(m)].split(' ')
 return '<div class="spotlights">'+codes.map(k=>{
 const x=days[keys.find(id=>id.startsWith(m)&&stamp(days[id])===k)]
 return `<button onclick="jumpDay('${x.id}')"><b>${num(x.d.getUTCDate())}</b> <span>${festName(x)||note(x).split(/ • | । /)[0]}</span></button>`
 }).join('')+'</div>'
}
Object.assign(dict,{
 dashNote:['Only the end of Dashatara differs. The daily table gives 10 January and the index gives 15 January. Makar Sankranti is listed on 15 January.','केवल दशतारा की समाप्ति में अन्तर है। तालिका में १० और सूची में १५ जनवरी है। मकर संक्रांति १५ जनवरी को है।','केवल दशताराक अन्तमे अन्तर अछि। तालिकामे १० आ सूचीमे १५ जनवरी अछि। मकर संक्रान्ति १५ जनवरी केँ अछि।','दशतारकसमाप्तौ एव भेदः। सारण्यां जनवरीमासस्य दशमं दिनं, सूच्यां पञ्चदशम्। मकरसङ्क्रान्तिः पञ्चदशे दिने।'],
 daysOf:['Festival dates','पर्व की तिथियाँ','पाबनिक दिन','पर्वदिनानि']
})
const cycles=[
 ['0803','0815','Madhushravani','मधुश्रावणी','madhushravani/2026'],
 ['1011','1020','Sharad Navratri','शारदीय नवरात्रि','I'],
 ['1113','1116','Chhath','छठ','I'],
 ['1116','1124','Sama-Chakeva','सामा चकेवा','sama-chakeva/2026'],
 ['0407','0415','Chaitra Navratri','चैत्र नवरात्रि','I'],
 ['0410','0413','Chaiti Chhath','चैती छठ','I']
]
const runs=x=>cycles.filter(([a,b])=>a<=stamp(x)&&stamp(x)<=b)
const runTitle=(a)=>a[2+(L?1:0)]
function rangeInfo(x){
 return runs(x).map(a=>`<div class="series"><b>${runTitle(a)}</b> · ${num(+a[0].slice(2))}–${num(+a[1].slice(2))} ${(L?mn:months)[x.d.getUTCMonth()]} · ${refLink(x,a[4])}</div>`).join('')
}
function eventText(x){
 let parts=[summary(x),note(x),extraName(x)].flatMap(t=>t.split(/ • | । /)).filter(Boolean)
 let seen=new Set()
 return parts.filter(p=>{let t=festKey(p);if(seen.has(t))return false;seen.add(t);return true}).join(' · ')
}
for(const row of `0817|nag-panchami|On Shravan Shukla Panchami, households honour the serpent deities with flowers and rice.|श्रावण शुक्ल पंचमी पर नाग देवताओं को फूल और चावल अर्पित करते हैं।|साओन शुक्ल पंचमी केँ नाग देवता केँ फूल आ चाउर चढ़ाओल जाइत अछि।|श्रावणशुक्लपञ्चम्यां नागदेवताभ्यः पुष्पाणि तण्डुलांश्च अर्पयन्ति।
0828|raksha-bandhan|On the full moon of Shravan, sisters tie rakhi and families exchange sweets and gifts.|श्रावण पूर्णिमा पर बहनें राखी बाँधती हैं। परिवार में मिठाई और उपहार बाँटे जाते हैं।|साओन पूर्णिमा केँ बहिन भाय केँ राखी बान्हैत छथि। घरमे मिठाइ आ उपहार बाँटल जाइत अछि।|श्रावणपूर्णिमायां भगिन्यः भ्रातृणां हस्तेषु रक्षासूत्राणि बध्नन्ति।
0904|krishna-janmashtami|Krishna’s birth is celebrated at midnight. The daily table places the breaking of the fast on 5 September.|मध्यरात्रि में कृष्ण जन्मोत्सव मनाया जाता है। पंचांग में पारण ५ सितम्बर को है।|आधि राति कृष्णक जन्मोत्सव मनाओल जाइत अछि। पारण ५ सितम्बर केँ अछि।|मध्यरात्रौ श्रीकृष्णजन्मोत्सवः। पञ्चाङ्गानुसारं परदिने पारणम्।
1011 1016 1018 1020|sharad-navratri|Sharad Navratri honours Durga in nine forms. The Panchang marks Kalash Sthapana on 11 October and Devi Visarjan on 21 October.|नवरात्रि में दुर्गा के नौ रूपों की पूजा होती है। पंचांग में ११ अक्टूबर को कलश स्थापना और २१ को देवी विसर्जन है।|नवरात्रिमे दुर्गाक नौ रूपक पूजा होइत अछि। पोथीमे ११ अक्टूबर कलशस्थापन आ २१ केँ विसर्जन अछि।|नवरात्रे दुर्गायाः नव रूपाणि पूज्यन्ते। पञ्चाङ्गे अक्टोबरमासस्य एकादशे दिने कलशस्थापनम् एकविंशे च विसर्जनम्।
1108|diwali|Households light diyas and worship Lakshmi and Ganesh. This Maithili edition also lists Kali Puja and Ulka Bhraman on the same night.|घरों में दीप जलाकर लक्ष्मी और गणेश की पूजा होती है। इस पंचांग में इसी रात काली पूजा और उल्का भ्रमण भी हैं।|घरमे दीप जरा लक्ष्मी आ गणेशक पूजा होइत अछि। पोथीमे एहि राति काली पूजा आ उल्का भ्रमण सेहो अछि।|गृहेषु दीपान् प्रज्वाल्य लक्ष्मीं गणेशं च पूजयन्ति। पञ्चाङ्गे कालीपूजा उल्काभ्रमणं च निर्दिष्टे।
0306|maha-shivaratri|The night is dedicated to Shiva. Common traditions include keeping vigil and offering water and bel leaves.|शिव की आराधना के लिए रात्रि जागरण और जल व बेलपत्र अर्पित करने की परम्परा है।|शिवक पूजामे राति जागब आ जल-बेलपात चढ़ायब प्रचलित अछि।|शिवपूजायां रात्रिजागरणं जलस्य बिल्वपत्राणां च अर्पणं प्रचलितम्।
0321 0322 0323|holi|Holi follows Holika Dahan. The book gives 21–22 March for these two events. The regional calendar gives 22–23 March.|होलिका दहन के अगले दिन रंग खेलते हैं। पुस्तक में २१–२२ मार्च और क्षेत्रीय कैलेंडर में २२–२३ मार्च हैं।|होलिका दहनक दोसर दिन रंग खेलल जाइत अछि। पोथीमे २१–२२ मार्च आ क्षेत्रीय सूचीमे २२–२३ मार्च अछि।|होलिकादहनस्य परदिने वर्णक्रीडा भवति। पुस्तके मार्चमासस्य २१–२२ दिनाङ्कौ, अन्यसूच्यां २२–२३ दिनाङ्कौ स्तः।
0414|satuain|Satuani marks Mesha Sankranti. Sattu, jaggery and raw mango are traditional foods before Jur Sital.|मेष संक्रांति पर सतुआइन मनाते हैं। जुड़ शीतल से पहले सत्तू, गुड़ और कच्चा आम खाने की परम्परा है।|मेष संक्रान्ति केँ सतुआइन होइत अछि। जुड़ शीतल सँ पहिने सतुआ, गुड़ आ टिकुला खाइत छथि।|मेषसङ्क्रान्तौ सक्तूनां गुडस्य आम्रफलस्य च सेवनं प्रचलितम्।
0415|ram-navami|Ram Navami commemorates Rama’s birth. Families read the Ramayana or visit a temple.|राम जन्मोत्सव पर रामायण पाठ और मन्दिर दर्शन की परम्परा है।|रामक जन्मोत्सवमे रामायण पाठ आ मन्दिर दर्शनक परम्परा अछि।|रामजन्मोत्सवे रामायणपाठः देवालयदर्शनं च प्रचलितम्।
0514|janaki-navami|Also called Sita Navami, this day celebrates Sita’s appearance in the field ploughed by King Janaka, according to Mithila tradition.|सीता नवमी पर जानकी का प्राकट्य मनाया जाता है। मान्यता है कि राजा जनक को खेत जोतते समय सीता मिली थीं।|सीता नवमी केँ जानकीक प्राकट्य मनाओल जाइत अछि। मान्यता अछि जे हर जोतैत काल राजा जनक केँ सीता भेटल छलीह।|सीतानवम्यां जानक्याः प्राकट्यं स्मर्यते। परम्परानुसारं क्षेत्रं कर्षन् जनकः सीतां प्राप्तवान्।
0604|vat-savitri|In Mithila, Vat Savitri is also called Barsait. Women wind thread around a banyan tree and listen to the story of Savitri and Satyavan.|मिथिला में इसे बरसाइत भी कहते हैं। वट वृक्ष में धागा बाँधकर सावित्री और सत्यवान की कथा सुनते हैं।|मिथिलामे एकरा बरसाइत कहैत छथि। बरक गाछमे सूत बान्हि सावित्री आ सत्यवानक कथा सुनैत छथि।|मिथिलायाम् अस्य नाम बरसाइत इत्यपि। वटवृक्षे सूत्रं बद्ध्वा सावित्रीसत्यवतोः कथां शृण्वन्ति।
0718|guru-purnima|On Ashadha Purnima, disciples honour their teachers and remember the sage Vyasa.|आषाढ़ पूर्णिमा पर गुरुजनों का सम्मान और महर्षि व्यास का स्मरण करते हैं।|आषाढ़ पूर्णिमा केँ गुरुजनक आदर आ महर्षि व्यासक स्मरण कयल जाइत अछि।|आषाढपूर्णिमायां शिष्याः गुरून् सम्मानयन्ति व्यासं च स्मरन्ति।`.split('\n')){
 const [dates,slug,...lines]=row.split('|')
 for(let k of dates.split(' '))(traditions[k]??=[]).push({ref:slug+'/'+(+k>=800?2026:2027),lines})
}
