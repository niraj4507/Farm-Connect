export interface NepalLocation {
  province: string;
  districts: { name: string; municipalities: string[] }[];
}

export const PROVINCES = [
  'Koshi Province',
  'Madhesh Province',
  'Bagmati Province',
  'Gandaki Province',
  'Lumbini Province',
  'Karnali Province',
  'Sudurpashchim Province',
];

export const NEPAL_LOCATIONS: NepalLocation[] = [
  {
    province: 'Koshi Province',
    districts: [
      { name: 'Bhojpur', municipalities: ['Bhojpur Municipality', 'Shadanand Municipality', 'Tyamkemaiyum Rural Municipality', 'Hwaku Rural Municipality'] },
      { name: 'Dhankuta', municipalities: ['Dhankuta Municipality', 'Pakhribas Municipality', 'Mahalaxmi Municipality', 'Sangurigadhi Rural Municipality'] },
      { name: 'Ilam', municipalities: ['Ilam Municipality', 'Deumai Municipality', 'Mai Municipality', 'Suryodaya Municipality', 'Fakphokthum Rural Municipality'] },
      { name: 'Jhapa', municipalities: ['Bhadrapur Municipality', 'Damak Municipality', 'Birtamod Municipality', 'Mechinagar Municipality', 'Kankai Municipality', 'Arjundhara Municipality', 'Shivasatakshi Municipality', 'Kachankawal Rural Municipality'] },
      { name: 'Khotang', municipalities: ['Diktel Rupakot Majuwagadhi Municipality', 'Halesi Tuwachung Municipality', 'Khotehang Rural Municipality', 'Aiselukharka Rural Municipality'] },
      { name: 'Morang', municipalities: ['Biratnagar Metropolitan City', 'Urlabari Municipality', 'Rangeli Municipality', 'Sundarharaicha Municipality', 'Belbari Municipality', 'Letang Municipality', 'Pathari-Shanishchare Municipality', 'Sunwarshi Municipality', 'Ratuwamai Rural Municipality'] },
      { name: 'Okhaldhunga', municipalities: ['Siddhicharan Municipality', 'Khijidemba Municipality', 'Sunkoshi Municipality', 'Molung Rural Municipality', 'Champadevi Rural Municipality'] },
      { name: 'Panchthar', municipalities: ['Phidim Municipality', 'Hilihang Municipality', 'Kummayak Rural Municipality', 'Miklajung Rural Municipality', 'Yangwarak Rural Municipality'] },
      { name: 'Sankhuwasabha', municipalities: ['Khandbari Municipality', 'Chainpur Municipality', 'Dharmadevi Municipality', 'Madi Municipality', 'Sabhapokhari Rural Municipality'] },
      { name: 'Solukhumbu', municipalities: ['Solududhkunda Municipality', 'Dudhkoshi Rural Municipality', 'Khumbupasanglahmu Rural Municipality', 'Necha Salyan Rural Municipality'] },
      { name: 'Sunsari', municipalities: ['Itahari Sub-Metropolitan City', 'Dharan Sub-Metropolitan City', 'Inaruwa Municipality', 'Ramdhuni Municipality', 'Duhabi Municipality', 'Barahchhetra Municipality', 'Koshi Rural Municipality', 'Gadhi Rural Municipality'] },
      { name: 'Taplejung', municipalities: ['Phungling Municipality', 'Aathrai Tribeni Rural Municipality', 'Sirijangha Rural Municipality', 'Meringden Rural Municipality', 'Maiwakhola Rural Municipality'] },
      { name: 'Terhathum', municipalities: ['Myanglung Municipality', 'Laligurans Municipality', 'Aathrai Rural Municipality', 'Chhathar Rural Municipality', 'Menchhayayem Rural Municipality'] },
      { name: 'Udayapur', municipalities: ['Triyuga Municipality', 'Katari Municipality', 'Chaudandigadhi Municipality', 'Belaka Municipality', 'Udayapurgadhi Rural Municipality'] },
    ],
  },
  {
    province: 'Madhesh Province',
    districts: [
      { name: 'Bara', municipalities: ['Kalaiya Sub-Metropolitan City', 'Jitpur Simara Sub-Metropolitan City', 'Nijgadh Municipality', 'Kolhabi Municipality', 'Mahagadhimai Municipality', 'Simraungadh Municipality', 'Pacharauta Municipality', 'Baragadhi Rural Municipality'] },
      { name: 'Dhanusha', municipalities: ['Janakpurdham Sub-Metropolitan City', 'Chhireshwarnath Municipality', 'Ganeshman Charnath Municipality', 'Dhanushadham Municipality', 'Nagarain Municipality', 'Bideha Municipality', 'Sabaila Municipality', 'Mithila Municipality', 'Kamala Municipality', 'Hansapur Municipality'] },
      { name: 'Mahottari', municipalities: ['Jaleshwar Municipality', 'Ramgopalpur Municipality', 'Bardibas Municipality', 'Gaushala Municipality', 'Loharpatti Municipality', 'Manra Shiswa Municipality', 'Matihani Municipality', 'Balawa Municipality', 'Aurahi Rural Municipality'] },
      { name: 'Parsa', municipalities: ['Birgunj Metropolitan City', 'Bahudarmai Municipality', 'Parsagadhi Municipality', 'Pokhariya Municipality', 'Bhisawa Rural Municipality', 'Jagarnathpur Rural Municipality'] },
      { name: 'Rautahat', municipalities: ['Chandrapur Municipality', 'Garuda Municipality', 'Brindaban Municipality', 'Rajdevi Municipality', 'Gaur Municipality', 'Rajpur Municipality', 'Gadhimai Municipality', 'Dewahi Gonahi Municipality', 'Gujara Municipality', 'Phatuwa Bijayapur Municipality'] },
      { name: 'Saptari', municipalities: ['Rajbiraj Municipality', 'Kanchanrup Municipality', 'Dakneshwari Municipality', 'Bodebarsain Municipality', 'Khadak Municipality', 'Shambhunath Municipality', 'Sursand Municipality', 'Belhi Chapena Rural Municipality', 'Surunga Municipality'] },
      { name: 'Sarlahi', municipalities: ['Malangwa Municipality', 'Bagmati Municipality', 'Ishworpur Municipality', 'Hariwan Municipality', 'Haripur Municipality', 'Lalbandi Municipality', 'Barahathwa Municipality', 'Chandranagar Rural Municipality', 'Godaita Municipality', 'Kabilasi Municipality'] },
      { name: 'Siraha', municipalities: ['Siraha Municipality', 'Lahan Municipality', 'Dhangadhimai Municipality', 'Mirchaiya Municipality', 'Golbazar Municipality', 'Kalyanpur Municipality', 'Karjanha Municipality', 'Sukhipur Municipality', 'Bhagwanpur Rural Municipality'] },
    ],
  },
  {
    province: 'Bagmati Province',
    districts: [
      { name: 'Bhaktapur', municipalities: ['Bhaktapur Municipality', 'Madhyapur Thimi Municipality', 'Changunarayan Municipality', 'Suryabinayak Municipality'] },
      { name: 'Chitwan', municipalities: ['Bharatpur Metropolitan City', 'Ratnanagar Municipality', 'Khairahani Municipality', 'Kalika Municipality', 'Madi Municipality', 'Rapti Municipality', 'Ichchhakamana Rural Municipality'] },
      { name: 'Dhading', municipalities: ['Nilkantha Municipality', 'Dhunibesi Municipality', 'Khaniyabas Municipality', 'Gajuri Municipality', 'Galchhi Municipality', 'Thakre Rural Municipality', 'Siddhalek Rural Municipality', 'Benighat Rorang Rural Municipality'] },
      { name: 'Dolakha', municipalities: ['Bhimeshwar Municipality', 'Jiri Municipality', 'Kalinchok Municipality', 'Melung Rural Municipality', 'Bigu Rural Municipality', 'Gaurishankar Rural Municipality'] },
      { name: 'Kathmandu', municipalities: ['Kathmandu Metropolitan City', 'Kirtipur Municipality', 'Budhanilkantha Municipality', 'Tokha Municipality', 'Tarakeshwar Municipality', 'Chandragiri Municipality', 'Nagarjun Municipality', 'Gokarneshwar Municipality', 'Kageshwari Manohara Municipality', 'Dakshinkali Municipality', 'Shankharapur Municipality'] },
      { name: 'Kavrepalanchok', municipalities: ['Dhulikhel Municipality', 'Banepa Municipality', 'Panauti Municipality', 'Panchkhal Municipality', 'Namobuddha Municipality', 'Mandandeupur Municipality', 'Khanikhola Rural Municipality', 'Roshi Rural Municipality'] },
      { name: 'Lalitpur', municipalities: ['Lalitpur Metropolitan City', 'Godawari Municipality', 'Mahalaxmi Municipality', 'Konjyosom Rural Municipality', 'Bagmati Rural Municipality', 'Mahankal Rural Municipality'] },
      { name: 'Makwanpur', municipalities: ['Hetauda Sub-Metropolitan City', 'Thaha Municipality', 'Bhimphedi Municipality', 'Manahari Rural Municipality', 'Raksirang Rural Municipality', 'Indrasarowar Rural Municipality', 'Bagmati Rural Municipality', 'Makawanpurgadhi Rural Municipality'] },
      { name: 'Nuwakot', municipalities: ['Bidur Municipality', 'Belkotgadhi Municipality', 'Kakani Municipality', 'Panchakanya Municipality', 'Likhu Rural Municipality', 'Shivapuri Rural Municipality', 'Tadi Rural Municipality'] },
      { name: 'Ramechhap', municipalities: ['Manthali Municipality', 'Ramechhap Municipality', 'Umakunda Rural Municipality', 'Khandadevi Rural Municipality', 'Doramba Rural Municipality', 'Likhu Tamakoshi Rural Municipality'] },
      { name: 'Rasuwa', municipalities: ['Uttargaya Municipality', 'Kalika Municipality', 'Naukunda Rural Municipality', 'Gosaikunda Rural Municipality', 'Aamachhodingmo Rural Municipality'] },
      { name: 'Sindhuli', municipalities: ['Kamalamai Municipality', 'Dudhouli Municipality', 'Golanjor Municipality', 'Marin Rural Municipality', 'Sunkoshi Rural Municipality', 'Tinpatan Rural Municipality', 'Hariharpurgadhi Rural Municipality'] },
      { name: 'Sindhupalchok', municipalities: ['Chautara Sangachowkgadhi Municipality', 'Melamchi Municipality', 'Barhabise Municipality', 'Balefi Rural Municipality', 'Helambu Rural Municipality', 'Jugal Rural Municipality', 'Panchpokhari Thangpal Rural Municipality', 'Sunkoshi Rural Municipality', 'Indrawati Rural Municipality', 'Lisankhu Pakhar Rural Municipality', 'Bhotekoshi Rural Municipality'] },
    ],
  },
  {
    province: 'Gandaki Province',
    districts: [
      { name: 'Baglung', municipalities: ['Baglung Municipality', 'Galkot Municipality', 'Jaimini Municipality', 'Bareng Rural Municipality', 'Kathekhola Rural Municipality', 'Tamankhola Rural Municipality', 'Dhorpatan Municipality'] },
      { name: 'Gorkha', municipalities: ['Gorkha Municipality', 'Palungtar Municipality', 'Sulikot Municipality', 'Siranchok Rural Municipality', 'Ajirkot Rural Municipality', 'Aarughat Rural Municipality', 'Bhimsen Rural Municipality', 'Gandaki Rural Municipality', 'Sahid Lakhan Rural Municipality', 'Dharche Rural Municipality'] },
      { name: 'Kaski', municipalities: ['Pokhara Metropolitan City', 'Annapurna Rural Municipality', 'Machhapuchchhre Rural Municipality', 'Madi Rural Municipality', 'Rupa Rural Municipality'] },
      { name: 'Lamjung', municipalities: ['Besisahar Municipality', 'Madhyanepal Municipality', 'Rainas Municipality', 'Dordi Rural Municipality', 'Dudhpokhari Rural Municipality', 'Kwholasothar Rural Municipality', 'Marsyangdi Rural Municipality', 'Sundarbazar Municipality'] },
      { name: 'Manang', municipalities: ['Chame Rural Municipality', 'Narpa Bhumi Rural Municipality', 'Nashong Rural Municipality'] },
      { name: 'Mustang', municipalities: ['Gharapjhong Rural Municipality', 'Barhagaun Muktichhetra Rural Municipality', 'Lomanthang Rural Municipality', 'Dalome Rural Municipality', 'Thasang Rural Municipality'] },
      { name: 'Myagdi', municipalities: ['Beni Municipality', 'Annapurna Rural Municipality', 'Dhaulagiri Rural Municipality', 'Malika Rural Municipality', 'Mangala Rural Municipality', 'Raghuganga Rural Municipality'] },
      { name: 'Nawalpur', municipalities: ['Kawasoti Municipality', 'Gaindakot Municipality', 'Devchuli Municipality', 'Madhyabindu Municipality', 'Baudikali Rural Municipality', 'Bulingtar Rural Municipality', 'Binayi Tribeni Rural Municipality', 'Hupsekot Rural Municipality'] },
      { name: 'Parbat', municipalities: ['Kushma Municipality', 'Phalewas Municipality', 'Bihadi Rural Municipality', 'Jaljala Rural Municipality', 'Modi Rural Municipality', 'Painyu Rural Municipality', 'Mahashila Rural Municipality'] },
      { name: 'Syangja', municipalities: ['Putalibazar Municipality', 'Waling Municipality', 'Chapakot Municipality', 'Phedikhola Rural Municipality', 'Arjunchaupari Rural Municipality', 'Aandhikhola Rural Municipality', 'Galyang Municipality', 'Kaligandaki Rural Municipality', 'Bhirwakot Rural Municipality', 'Harinas Rural Municipality', 'Biruwa Rural Municipality'] },
      { name: 'Tanahun', municipalities: ['Damauli Byas Municipality', 'Shuklagandaki Municipality', 'Bhanu Municipality', 'Bhimad Municipality', 'Anbukhaireni Rural Municipality', 'Devghat Rural Municipality', 'Bandipur Rural Municipality', 'Rishing Rural Municipality', 'Ghiring Rural Municipality', 'Myagde Rural Municipality'] },
    ],
  },
  {
    province: 'Lumbini Province',
    districts: [
      { name: 'Arghakhanchi', municipalities: ['Sandhikharka Municipality', 'Sitganga Municipality', 'Chhatradev Rural Municipality', 'Bhumikasthan Municipality', 'Panini Rural Municipality', 'Malarani Rural Municipality'] },
      { name: 'Banke', municipalities: ['Nepalgunj Sub-Metropolitan City', 'Narainapur Rural Municipality', 'Rapti Sonari Rural Municipality', 'Kohalpur Municipality', 'Baijanath Rural Municipality', 'Duduwa Rural Municipality', 'Janaki Rural Municipality', 'Khajura Rural Municipality'] },
      { name: 'Bardiya', municipalities: ['Gulariya Municipality', 'Madhuwan Municipality', 'Rajapur Municipality', 'Thakurbaba Municipality', 'Bansgadhi Municipality', 'Barbardiya Municipality', 'Badhaiyatal Rural Municipality', 'Geruwa Rural Municipality', 'Madhuban Municipality'] },
      { name: 'Dang', municipalities: ['Ghorahi Sub-Metropolitan City', 'Tulsipur Sub-Metropolitan City', 'Lamahi Municipality', 'Banglachuli Rural Municipality', 'Dangisharan Rural Municipality', 'Gadhawa Rural Municipality', 'Rajpur Rural Municipality', 'Rapti Rural Municipality', 'Shantinagar Rural Municipality'] },
      { name: 'Gulmi', municipalities: ['Tamghas Municipality', 'Resunga Municipality', 'Musikot Municipality', 'Isma Rural Municipality', 'Ruru Rural Municipality', 'Chandrakot Rural Municipality', 'Gulmi Darbar Rural Municipality', 'Madane Rural Municipality', 'Satyawati Rural Municipality', 'Kaligandaki Rural Municipality'] },
      { name: 'Kapilvastu', municipalities: ['Kapilvastu Municipality', 'Buddhabhumi Municipality', 'Banganga Municipality', 'Shivaraj Municipality', 'Maharajgunj Municipality', 'Krishnanagar Municipality', 'Mayadevi Rural Municipality', 'Yashodhara Rural Municipality', 'Bijayanagar Rural Municipality'] },
      { name: 'Palpa', municipalities: ['Tansen Municipality', 'Rampur Municipality', 'Rainadevi Chhahara Rural Municipality', 'Ripdikot Rural Municipality', 'Purbakhola Rural Municipality', 'Nisdi Rural Municipality', 'Mathagadhi Rural Municipality', 'Tinau Rural Municipality', 'Rambha Rural Municipality'] },
      { name: 'Pyuthan', municipalities: ['Pyuthan Municipality', 'Sworgadwari Municipality', 'Gaumukhi Municipality', 'Mandavi Rural Municipality', 'Sarumarani Rural Municipality', 'Mallarani Rural Municipality', 'Jhimruk Rural Municipality', 'Naubahini Rural Municipality', 'Airawati Rural Municipality'] },
      { name: 'Rolpa', municipalities: ['Rolpa Municipality', 'Liwang Municipality', 'Thabang Rural Municipality', 'Madi Rural Municipality', 'Sunchhahari Rural Municipality', 'Pariwartan Rural Municipality', 'Runtigadhi Rural Municipality', 'Triveni Rural Municipality', 'Gangadev Rural Municipality', 'Sukidaha Rural Municipality'] },
      { name: 'Rukum East', municipalities: ['Putha Uttarganga Rural Municipality', 'Bhume Rural Municipality', 'Sisne Rural Municipality'] },
      { name: 'Rupandehi', municipalities: ['Butwal Sub-Metropolitan City', 'Siddharthanagar Municipality', 'Devdaha Municipality', 'Lumbini Sanskritik Municipality', 'Sainamaina Municipality', 'Tilottama Municipality', 'Gaidahawa Rural Municipality', 'Kanchan Rural Municipality', 'Kotahimai Rural Municipality', 'Marchawari Rural Municipality', 'Mayadevi Rural Municipality', 'Rohini Rural Municipality', 'Siyari Rural Municipality', 'Suddhodhan Rural Municipality', 'Shuddhodhan Rural Municipality'] },
    ],
  },
  {
    province: 'Karnali Province',
    districts: [
      { name: 'Dailekh', municipalities: ['Narayan Municipality', 'Dullu Municipality', 'Chamunda Bindrasaini Municipality', 'Aathbis Municipality', 'Bhairabi Rural Municipality', 'Naumule Rural Municipality', 'Mahabu Rural Municipality', 'Bhagawatimai Rural Municipality', 'Gurans Rural Municipality', 'Dungeshwar Rural Municipality', 'Bhawani Rural Municipality'] },
      { name: 'Dolpa', municipalities: ['Thuli Bheri Municipality', 'Dolpo Buddha Rural Municipality', 'Shey Phoksundo Rural Municipality', 'Jagadulla Rural Municipality', 'Mudkechula Rural Municipality', 'Kaike Rural Municipality', 'Tonpa Rural Municipality', 'Chharka Tangsong Rural Municipality'] },
      { name: 'Humla', municipalities: ['Simkot Rural Municipality', 'Namkha Rural Municipality', 'Kharpunath Rural Municipality', 'Sarkegad Rural Municipality', 'Chankheli Rural Municipality', 'Adanchuli Rural Municipality', 'Tanjakot Rural Municipality'] },
      { name: 'Jajarkot', municipalities: ['Khalanga Municipality', 'Bheri Municipality', 'Junichande Rural Municipality', 'Barahatal Rural Municipality', 'Kuse Rural Municipality', 'Shivalaya Rural Municipality', 'Chhedagad Municipality', 'Nalgad Municipality', 'Barekot Rural Municipality'] },
      { name: 'Jumla', municipalities: ['Jumla Khalanga Municipality', 'Chandannath Municipality', 'Tila Rural Municipality', 'Hima Rural Municipality', 'Sinja Rural Municipality', 'Tatopani Rural Municipality', 'Guthichaur Rural Municipality', 'Kanakasundari Rural Municipality'] },
      { name: 'Kalikot', municipalities: ['Khandachakra Municipality', 'Raskot Municipality', 'Tilagufi Municipality', 'Pachaljharana Rural Municipality', 'Sanni Triveni Rural Municipality', 'Shubha Kalika Rural Municipality', 'Mahawai Rural Municipality', 'Narharinath Rural Municipality', 'Palata Rural Municipality'] },
      { name: 'Mugu', municipalities: ['Chhayanath Rara Municipality', 'Mugum Karmarong Rural Municipality', 'Soru Rural Municipality', 'Khatyad Rural Municipality'] },
      { name: 'Rukum West', municipalities: ['Musikot Municipality', 'Chaurjahari Municipality', 'Aathbiskot Municipality', 'Banphikot Rural Municipality', 'Sanibheri Rural Municipality', 'Triveni Rural Municipality'] },
      { name: 'Salyan', municipalities: ['Sharada Municipality', 'Bagchaur Municipality', 'Bangad Kupinde Municipality', 'Kalimati Rural Municipality', 'Siddha Kumakh Rural Municipality', 'Kapurkot Rural Municipality', 'Chhatreshwari Rural Municipality', 'Tribeni Rural Municipality', 'Kumakhmalika Rural Municipality', 'Darma Rural Municipality'] },
      { name: 'Surkhet', municipalities: ['Birendranagar Municipality', 'Bheriganga Municipality', 'Gurbhakot Municipality', 'Lekbesi Municipality', 'Barahatal Rural Municipality', 'Chaukune Rural Municipality', 'Chingad Rural Municipality', 'Simta Rural Municipality', 'Panchapuri Municipality'] },
    ],
  },
  {
    province: 'Sudurpashchim Province',
    districts: [
      { name: 'Achham', municipalities: ['Mangalsen Municipality', 'Kamalbazar Municipality', 'Panchadewal Binayak Municipality', 'Sanphebagar Municipality', 'Mellekh Rural Municipality', 'Bannigadhi Jayagadh Rural Municipality', 'Chaurpati Rural Municipality', 'Rammaron Rural Municipality', 'Dhakari Rural Municipality', 'Turmakhand Rural Municipality'] },
      { name: 'Baitadi', municipalities: ['Dasharathchand Municipality', 'Patan Municipality', 'Melauli Municipality', 'Purchaudi Municipality', 'Shivanath Municipality', 'Dogadakedar Rural Municipality', 'Sigas Rural Municipality', 'Surnaya Rural Municipality', 'Pancheshwar Rural Municipality'] },
      { name: 'Bajhang', municipalities: ['Jaya Prithvi Municipality', 'Bungal Municipality', 'Talkot Rural Municipality', 'Masta Rural Municipality', 'Khaptadchhanna Rural Municipality', 'Durgathali Rural Municipality', 'Kedarsyu Rural Municipality', 'Chhabispathivera Rural Municipality', 'Thalara Rural Municipality', 'Bitthadchir Rural Municipality', 'Saipal Rural Municipality'] },
      { name: 'Bajura', municipalities: ['Badimalika Municipality', 'Triveni Municipality', 'Budhiganga Municipality', 'Budhinanda Municipality', 'Gaumul Rural Municipality', 'Pandav Gupha Rural Municipality', 'Himali Rural Municipality', 'Swamikartik Khapar Rural Municipality', 'Simsa Chaur Rural Municipality'] },
      { name: 'Dadeldhura', municipalities: ['Amargadhi Municipality', 'Parashuram Municipality', 'Alital Rural Municipality', 'Bhageshwar Rural Municipality', 'Navadurga Rural Municipality', 'Ajaymeru Rural Municipality', 'Ganyapdhura Rural Municipality'] },
      { name: 'Darchula', municipalities: ['Mahakali Municipality', 'Shailyashikhar Municipality', 'Lekam Rural Municipality', 'Duhun Rural Municipality', 'Naugad Rural Municipality', 'Marma Rural Municipality', 'Malikaarjun Rural Municipality', 'Apihimal Rural Municipality', 'Byas Rural Municipality'] },
      { name: 'Doti', municipalities: ['Dipayal Silgadhi Municipality', 'Shikhar Municipality', 'Purbichauki Rural Municipality', 'Aayarpan Municipality', 'Jorayal Rural Municipality', 'Sayal Rural Municipality', 'Badikedar Rural Municipality', 'Bogatan Phudsil Rural Municipality', 'K.I. Singh Rural Municipality'] },
      { name: 'Kailali', municipalities: ['Dhangadhi Sub-Metropolitan City', 'Tikapur Municipality', 'Ghodaghodi Municipality', 'Lamkichuha Municipality', 'Bhajani Municipality', 'Godawari Municipality', 'Gauriganga Municipality', 'Janaki Rural Municipality', 'Bardagoriya Rural Municipality', 'Mohanyal Rural Municipality', 'Kailari Rural Municipality', 'Joshipur Rural Municipality', 'Chure Rural Municipality'] },
      { name: 'Kanchanpur', municipalities: ['Bhimdatta Municipality', 'Punarbas Municipality', 'Bedkot Municipality', 'Mahakali Municipality', 'Belauri Municipality', 'Shuklaphanta Municipality', 'Krishnapur Municipality', 'Beldandi Rural Municipality', 'Laljhadi Rural Municipality'] },
    ],
  },
];

export function getDistricts(province: string): string[] {
  const p = NEPAL_LOCATIONS.find((x) => x.province === province);
  return p ? p.districts.map((d) => d.name) : [];
}

export function getMunicipalities(province: string, district: string): string[] {
  const p = NEPAL_LOCATIONS.find((x) => x.province === province);
  const d = p?.districts.find((x) => x.name === district);
  return d ? d.municipalities.filter((m) => !m.startsWith('Note:')) : [];
}
