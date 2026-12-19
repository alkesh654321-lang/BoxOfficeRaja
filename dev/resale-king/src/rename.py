import sys
R=[("Maharaja's Rolls-Royce","Maharaja's Rolz-Royal"),
("Maruti 800","Maruto 800"),("Maruti Zen","Maruto Zenn"),("Maruti Alto","Maruto Altto"),("Maruti WagonR","Maruto WaganR"),("Maruti Swift","Maruto Swyft"),
("Hyundai Santro","Hyundo Santra"),("Hyundai i20","Hyundo i21"),("Tata Indica","Taata Indika"),("Tata Nano","Taata Naano"),("Maruti Esteem","Maruto Esteam"),
("Maruti Dzire","Maruto Dezire"),("Honda City","Hondo Citi"),("Hyundai Verna","Hyundo Varna"),("Maruti Omni","Maruto Omny"),("Toyota Qualis","Toyata Qualiss"),
("Toyota Innova","Toyata Inova"),("Tata Sumo","Taata Suumo"),("Mahindra Bolero Pickup","Mahendra Bolera Pickup"),("Mahindra Bolero","Mahendra Bolera"),("Mahindra Scorpio","Mahendra Scorpyo"),
("Tata Safari","Taata Safaari"),("Hyundai Creta","Hyundo Kreta"),("Toyota Fortuner","Toyata Fortuna"),("Maruti Gypsy","Maruto Gipsy"),("Mahindra Thar","Mahendra Thaar"),
("Premier Padmini","Premia Padmani"),("Hindustan Ambassador","Hindostan Ambassadar"),("Hindustan Contessa","Hindostan Contesa"),("Standard Herald","Standerd Herold"),
("Fiat 1100 Elegant","Fiaat 1100 Elegant"),("Maruti SS80","Maruto SS80"),("Mahindra CJ-3B Jeep","Mahendra CJ-3B Jeap"),("Hindustan Landmaster","Hindostan Landmastar"),
("Sipani Dolphin","Sipany Dolfin"),("Morris Minor","Moris Minar"),("Austin 7","Austen 7"),
("Suzuki Jimny","Suzoki Jimmy"),("VW Beetle","VV Beetel"),("Mini Cooper Classic","Minni Kooper Classic"),("Jeep Wrangler","Jeap Wrangla"),("Ford Mustang","Forde Mustung"),
("Land Rover Defender","Land Roamer Defendor"),("Toyota Land Cruiser","Toyata Land Kruiser"),("Toyota Supra","Toyata Supraa"),("Nissan GT-R","Nisaan GT-X"),
("Mercedes G-Wagen","Merzedes G-Wagon"),("Porsche 911","Porshe 911"),
("Hero Splendor","Heero Splendour"),("Bajaj Pulsar 150","Bajaaj Pulsor 150"),("TVS Apache RTR","TBS Apachi RTR"),("Royal Enfield Classic 350","Royal Enfeld Klassic 350"),
("Honda Activa","Hondo Aktiva"),("TVS Jupiter","TBS Jupitar"),("Suzuki Access 125","Suzoki Axess 125"),("Bajaj RE auto rickshaw","Bajaaj RE auto rickshaw"),
("Piaggio Ape","Piagio Aape"),("Tata Ace (Chhota Hathi)","Taata Aice (Chhota Hathi)"),("Ashok Leyland Dost","Ashok Laylond Dost"),("Force Traveller","Forse Travellor"),
("Tata 407","Taata 407"),("Eicher Pro 2049","Eichar Pro 2049"),("Yamaha RX100","Yamoha RX100"),("Bajaj Chetak (old)","Bajaaj Chetuk (old)"),("'Lambretta'","'Lambreta'"),
("Royal Enfield Bullet (old)","Royal Enfeld Bulet (old)"),("Jawa 250","Jaawa 250"),("Kawasaki Ninja 650","Kawasako Ninjaa 650"),
("Harley-Davidson Fat Boy","Harly-Davidsun Fat Boi"),("Ducati Panigale V2","Ducatti Panigaal V2"),
("'Zomato rider Arjun'","'Food-delivery rider Arjun'"),("Ek YouTube car reviewer","Ek video car reviewer")]
f=sys.argv[1];s=open(f).read()
for a,b in R:
    n=s.count(a)
    if n==0:print('MISSING',a)
    s=s.replace(a,b)
open(f,'w').write(s)
