const $ = i => document.getElementById(i);

const I = {
  // Beverages
  masalaTea: 'images/masala-tea.jpg',
  hotCoffee: 'images/hot-coffee.svg',
  coldCoffee: 'images/cold-coffee.jpg',
  coldCoffeeIceCream: 'images/cold-coffee-ice-cream.svg',
  coldDrinks: 'images/cold-drinks.svg',
  mineralWater: 'images/mineral-water.svg',
  vanillaShake: 'images/vanilla-shake.jpg',
  strawberryShake: 'images/strawberry-shake.jpg',
  chocolateShake: 'images/chocolate-shake.jpg',
  sweetLassi: 'images/sweet-lassi.jpg',

  // Soups
  tomatoSoup: 'images/tomato-soup.jpg',
  hotAndSourSoup: 'images/hot-and-sour-soup.jpg',
  sweetCornSoup: 'images/sweet-corn-soup.svg',
  manchowSoup: 'images/manchow-soup.svg',

  // Snacks & Small Bites
  paneerPakoda: 'images/paneer-pakoda.jpg',
  springRoll: 'images/spring-roll.jpg',
  frenchFries: 'images/french-fries.jpg',
  paneer65: 'images/paneer-65.jpg',
  pavBhaji: 'images/pav-bhaji.jpg',
  chholaBhatura: 'images/chhola-bhatura.jpg',
  vegMaggi: 'images/veg-maggi.svg',
  masalaDosa: 'images/masala-dosa.jpg',

  // Burgers, Sandwiches & Pizzas
  vegBurger: 'images/veg-burger.jpg',
  alooTikkiBurger: 'images/aloo-tikki-burger.svg',
  doubleDeckerBurger: 'images/double-decker-burger.svg',
  paneerTikkiBurger: 'images/paneer-tikki-burger.jpg',
  vegSandwich: 'images/veg-sandwich.svg',
  cheeseSandwich: 'images/cheese-sandwich.svg',
  paneerSandwich: 'images/paneer-sandwich.svg',
  margheritaPizza: 'images/margherita-pizza.jpg',
  paneerTikkaPizza: 'images/paneer-tikka-pizza.svg',
  cornCapsicumPizza: 'images/corn-capsicum-pizza.jpg',

  // Chinese
  vegChowmein: 'images/veg-chowmein.jpg',
  chilliPaneer: 'images/chilli-paneer.svg',
  vegManchurian: 'images/veg-manchurian.svg',
  vegFriedRice: 'images/veg-fried-rice.jpg',
  honeyChilliPotato: 'images/honey-chilli-potato.svg',
  vegMomos: 'images/veg-momos.jpg',
  friedMomos: 'images/fried-momos.svg',

  // Combos, Thalis & Indian Mains
  vegThali: 'images/veg-thali.svg',
  specialThali: 'images/special-thali.svg',
  deluxThali: 'images/delux-thali.svg',
  paneerButterMasala: 'images/paneer-butter-masala.jpg',
  paneerLababdar: 'images/paneer-lababdar.jpg',
  paneerTikkaMasala: 'images/paneer-tikka-masala.jpg',
  kadhaiPaneer: 'images/kadhai-paneer.jpg',
  palakPaneer: 'images/palak-paneer.svg',
  dalFry: 'images/dal-fry.jpg',
  dalTadka: 'images/dal-tadka.jpg',
  dalMakhani: 'images/dal-makhani.jpg',
  cholaMasala: 'images/chola-masala.jpg',
  rajmaRasila: 'images/rajma-rasila.svg',
  malaiKofta: 'images/malai-kofta.svg',
  mixVeg: 'images/mix-veg.jpg',
  dumAloo: 'images/dum-aloo.svg',

  // Rice, Breads & Desserts
  plainRice: 'images/plain-rice.jpg',
  jeeraRice: 'images/jeera-rice.jpg',
  vegBiryani: 'images/veg-biryani.jpg',
  tawaRoti: 'images/tawa-roti.jpg',
  lachhaParatha: 'images/lachha-paratha.jpg',
  alooParatha: 'images/aloo-paratha.svg',
  butterNaan: 'images/butter-naan.svg',
  vanillaIceCream: 'images/vanilla-ice-cream.svg',
  chocolateIceCream: 'images/chocolate-ice-cream.svg',
  kesarPistaIceCream: 'images/kesar-pista-ice-cream.svg',
  butterscotchIceCream: 'images/butterscotch-ice-cream.svg',
  iceCreamSundae: 'images/ice-cream-sundae.jpg',
  gulabJamun: 'images/gulab-jamun.jpg',
  shahiTukda: 'images/shahi-tukda.svg',

  // Restaurant spaces
  dining: 'images/restaurant-dining.jpg',
  celebration: 'images/restaurant-celebration.jpg',
  counter: 'images/restaurant-counter.jpg',
  exterior: 'images/restaurant-exterior.jpg',
};

const CATS = [
  { name: 'Beverages', icon: 'images/icons/beverages.svg', cover: I.coldCoffee },
  { name: 'Soups', icon: 'images/icons/soups.svg', cover: I.tomatoSoup },
  { name: 'Snacks', icon: 'images/icons/snacks.svg', cover: I.paneerPakoda },
  { name: 'Small Bites', icon: 'images/icons/small-bites.svg', cover: I.pavBhaji },
  { name: 'Burgers, Sandwiches & Pizzas', icon: 'images/icons/burgers-pizzas.svg', cover: I.margheritaPizza },
  { name: 'Chinese Menu', icon: 'images/icons/chinese.svg', cover: I.vegChowmein },
  { name: 'Combos & Thalis', icon: 'images/icons/combos-thalis.svg', cover: I.deluxThali },
  { name: 'Indian Aroma', icon: 'images/icons/indian-aroma.svg', cover: I.paneerButterMasala },
  { name: 'Pulses', icon: 'images/icons/pulses.svg', cover: I.dalMakhani },
  { name: 'Veg Main Course', icon: 'images/icons/veg-mains.svg', cover: I.malaiKofta },
  { name: 'Rice & Biryani', icon: 'images/icons/rice-biryani.svg', cover: I.vegBiryani },
  { name: 'Tawa & Tandoor Breads', icon: 'images/icons/breads.svg', cover: I.butterNaan },
  { name: 'Desserts & Ice Cream', icon: 'images/icons/desserts.svg', cover: I.gulabJamun },
];

// [name, categoryIndex, priceOrHalf, fullPriceOrNull, image, description, badge?]
const RAW_MENU = [
  // 0: Beverages (from BEVERAGES (3.pdf & fooding.pdf)
  ['Tea (Normal)', 0, 30, null, I.masalaTea, 'Freshly brewed classic Indian milk tea.', 'CLASSIC'],
  ['Tea (Special)', 0, 40, null, I.masalaTea, 'Aromatic cardamom, ginger & masala kulhad chai.'],
  ['Hot Coffee', 0, 50, null, I.hotCoffee, 'Steaming frothy hot espresso coffee.'],
  ['Cold Coffee', 0, 120, null, I.coldCoffee, 'Chilled blended creamy café-style cold coffee.', 'POPULAR'],
  ['Cold Coffee (With Ice Cream)', 0, 150, null, I.coldCoffeeIceCream, 'Chilled cold coffee topped with a scoop of vanilla ice cream.'],
  ['Cold Drinks (Per Glass)', 0, 40, null, I.coldDrinks, 'Chilled fizzy aerated beverages served over ice.'],
  ['Mineral Water', 0, 20, null, I.mineralWater, 'Packaged chilled mineral water (On MRP).', 'ON MRP', true],
  ['Vanilla Shake', 0, 125, null, I.vanillaShake, 'Thick creamy vanilla bean milkshake topped with whipped cream.'],
  ['Strawberry Shake', 0, 125, null, I.strawberryShake, 'Refreshing strawberry thick shake blended with sweet cream.'],
  ['Chocolate Shake', 0, 140, null, I.chocolateShake, 'Rich dark chocolate thick shake with cocoa swirls.'],
  ['Lassi', 0, 70, null, I.sweetLassi, 'Traditional creamy sweet Punjabi lassi served chilled.'],

  // 1: Soups (fooding.pdf p3)
  ['Tomato Soup', 1, 125, null, I.tomatoSoup, 'Velvety roasted tomato soup finished with fresh cream and croutons.'],
  ['Veg. Soup', 1, 125, null, I.sweetCornSoup, 'Light and nourishing clear garden vegetable soup.'],
  ['Hot & Sour Soup', 1, 125, null, I.hotAndSourSoup, 'Tangy & peppery Indo-Chinese broth loaded with veggies.'],
  ['Sweet Corn Soup', 1, 125, null, I.sweetCornSoup, 'Comforting golden creamy sweet corn & vegetable soup.'],
  ['Peking Soup', 1, 125, null, I.hotAndSourSoup, 'Savory spiced Peking-style vegetable soup.'],
  ['Manchow Soup', 1, 125, null, I.manchowSoup, 'Garlic-soy vegetable soup topped with crispy fried noodles.', 'FAVOURITE'],
  ['Mushroom Soup', 1, 125, null, I.hotAndSourSoup, 'Earthy rich mushroom soup simmered with herbs.'],
  ['Tomato Shorba', 1, 125, null, I.tomatoSoup, 'Indian spiced roasted tomato shorba with coriander.'],
  ['Seb Dahi ka Shorba', 1, 125, null, I.tomatoSoup, 'Traditional creamy yogurt & apple spiced Indian shorba.'],

  // 2: Snacks (fooding.pdf p4)
  ['Paneer Pakoda (8 pc.)', 2, 150, null, I.paneerPakoda, 'Crispy gram-flour battered cottage cheese fritters with green chutney.', 'BESTSELLER'],
  ['Spring Roll (8 pc.)', 2, 150, null, I.springRoll, 'Golden crunchy vegetable spring rolls served with chilli-garlic dip.'],
  ['Aloo Pakoda (8 pc.)', 2, 100, null, I.paneerPakoda, 'Crisp spiced potato slices dipped in golden besan batter.'],
  ['Pyaz Pakoda (8 pc.)', 2, 125, null, I.paneerPakoda, 'Crunchy onion fritters tempered with ajwain & green chillies.'],
  ['Mix Veg. Pakoda (8 pc.)', 2, 150, null, I.paneerPakoda, 'Assorted seasonal vegetable fritters served hot with mint dip.'],
  ['Veg. Cutlet (8 pc.)', 2, 120, null, I.springRoll, 'Crispy breadcrumb-coated mashed vegetable & herb patties.'],
  ['French Fries', 2, 100, null, I.frenchFries, 'Crisp golden salted potato fries served with ketchup.'],
  ['Fried Corn', 2, 200, null, I.paneer65, 'Crispy wok-tossed sweet corn kernels with peppers & chaat masala.'],
  ['Paneer 65', 2, 280, null, I.paneer65, 'Fiery South-Indian style crispy paneer tossed with curry leaves.', 'SPICY'],

  // 3: Small Bites (BEVERAGES (3.pdf p4)
  ['Pav Bhaji', 3, 120, null, I.pavBhaji, 'Buttery spiced mashed vegetable bhaji served with 2 toasted pav buns.', 'POPULAR'],
  ['Chhola Bhatura', 3, 120, null, I.chholaBhatura, 'Fluffy golden bhaturas paired with tangy spiced Punjabi chhole.', 'BESTSELLER'],
  ['Veg Maggi', 3, 80, null, I.vegMaggi, 'Hot masala Maggi noodles cooked with fresh green peas & veggies.'],
  ['Paneer Maggi', 3, 100, null, I.vegMaggi, 'Classic masala Maggi loaded with soft spiced paneer cubes.'],
  ['Masala Dosa', 3, 120, null, I.masalaDosa, 'Crispy golden dosa stuffed with spiced potato masala, sambar & chutney.', 'CLASSIC'],
  ['Plain Dosa', 3, 100, null, I.masalaDosa, 'Crisp golden rice-lentil crepe served with sambar & coconut chutney.'],
  ['Paneer Dosa', 3, 150, null, I.masalaDosa, 'Crispy dosa filled with spiced grated paneer & onion masala.'],

  // 4: Burgers, Sandwiches & Pizzas (fooding.pdf p7)
  ['Veg. Burger', 4, 100, null, I.vegBurger, 'Crispy garden vegetable patty with fresh lettuce, tomato & creamy sauce.'],
  ['Aloo Tikki Burger', 4, 120, null, I.alooTikkiBurger, 'Spiced Indian aloo tikki patty with mint mayo, onion & toasted bun.'],
  ['Double Decker Burger', 4, 180, null, I.doubleDeckerBurger, 'Double crispy patties layered with melted cheese & house burger sauce.', 'LOADED'],
  ['Paneer Tikki Burger', 4, 130, null, I.paneerTikkiBurger, 'Golden crusted spiced paneer patty with melted cheddar & tandoori mayo.', 'CHEF SPECIAL'],
  ['Veg. Sandwich', 4, 60, null, I.vegSandwich, 'Fresh toasted vegetable sandwich with cucumber, tomato & green chutney.'],
  ['Cheese Sandwich', 4, 80, null, I.cheeseSandwich, 'Golden grilled sandwich stuffed with rich melted mozzarella & cheddar.'],
  ['Double Decker Veg. Sandwich', 4, 120, null, I.vegSandwich, 'Triple-layer club sandwich packed with veggies, coleslaw & cheese.'],
  ['Paneer Sandwich', 4, 120, null, I.paneerSandwich, 'Grilled masala paneer sandwich with capsicum & spiced mayo.'],
  ['Margherita Pizza', 4, 79, null, I.margheritaPizza, 'Classic golden pizza topped with tangy tomato sauce, mozzarella & basil.', 'POPULAR'],
  ['Paneer Tikka Pizza', 4, 99, null, I.paneerTikkaPizza, 'Smoky tandoori paneer cubes, capsicum, onions & melted mozzarella.'],
  ['Classic Corn Pizza', 4, 110, null, I.cornCapsicumPizza, 'Sweet golden corn kernels over rich cheese & herbed pizza sauce.'],
  ['Classic Onion Capsicum Pizza', 4, 110, null, I.cornCapsicumPizza, 'Crunchy sliced onions & green capsicum on bubbling mozzarella cheese.'],

  // 5: Chinese Menu - Half / Full (fooding.pdf p5)
  ['Veg Chowmein', 5, 140, 270, I.vegChowmein, 'Wok-tossed noodles with crisp cabbage, carrots, capsicum & soy sauce.', 'POPULAR'],
  ['Paneer Chowmein', 5, 160, 270, I.vegChowmein, 'Hakka noodles tossed with seared paneer cubes & crunchy veggies.'],
  ['Chilli Garlic Chowmein', 5, 160, 270, I.vegChowmein, 'Fiery roasted garlic & red chilli wok-tossed chowmein noodles.', 'SPICY'],
  ['Chilli Paneer Dry/Gravy', 5, 150, 280, I.chilliPaneer, 'Crispy paneer tossed with bell peppers & onions in spicy soy-chilli sauce.', 'BESTSELLER'],
  ['Paneer Manchurian Dry/Gravy', 5, 160, 300, I.vegManchurian, 'Paneer dumplings simmered in savory garlic-ginger Manchurian sauce.'],
  ['Veg. Fried Rice', 5, 150, 280, I.vegFriedRice, 'Aromatic long-grain rice stir-fried with seasonal vegetables & spring onion.'],
  ['Paneer Fried Rice', 5, 180, 350, I.vegFriedRice, 'Wok-tossed vegetable fried rice loaded with golden paneer cubes.'],
  ['Chilli Garlic Fried Rice', 5, 180, 350, I.vegFriedRice, 'Spicy burnt-garlic & red chilli vegetable fried rice.'],
  ['Veg. Manchurian Dry/Gravy', 5, 150, 280, I.vegManchurian, 'Crispy vegetable balls coated in rich umami Manchurian gravy.'],
  ['Chilli Potato', 5, 100, 180, I.honeyChilliPotato, 'Crisp potato fingers tossed in tangy chilli-garlic sauce.'],
  ['Honey Chilli Potato', 5, 120, 200, I.honeyChilliPotato, 'Crispy glazed potatoes tossed in sweet honey, chilli & toasted sesame.', 'POPULAR'],
  ['Veg. Momos', 5, 50, 100, I.vegMomos, 'Steamed hand-folded vegetable dumplings served with fiery red chutney.'],
  ['Veg. Fried Momos', 5, 60, 120, I.friedMomos, 'Golden crispy fried veg momos with spicy street-style momo dip.'],
  ['Paneer Momos', 5, 70, 140, I.vegMomos, 'Soft steamed dumplings stuffed with spiced minced paneer & herbs.'],
  ['Paneer Fried Momos', 5, 80, 160, I.friedMomos, 'Crunchy golden-fried paneer momos served with fiery tomato chutney.'],

  // 6: Combos & Thalis (fooding.pdf p6)
  ['Paneer Masala With Paratha (2 pcs.)', 6, 149, null, I.paneerButterMasala, 'Rich paneer masala served with 2 flaky tawa parathas.'],
  ['Kadhai Paneer With Paratha (2 pcs.)', 6, 149, null, I.kadhaiPaneer, 'Spiced kadhai paneer paired with 2 freshly made parathas.'],
  ['Paneer Tikka Masala With Paratha (2 pcs.)', 6, 149, null, I.paneerTikkaMasala, 'Char-grilled paneer tikka masala with 2 warm parathas.'],
  ['Paneer Chilli With Rice', 6, 149, null, I.chilliPaneer, 'Chilli paneer gravy served with steamed fried rice.'],
  ['Paneer Chilli With 2 Roti', 6, 149, null, I.chilliPaneer, 'Indo-Chinese chilli paneer paired with 2 soft rotis.'],
  ['Paneer Manchurian With Rice', 6, 149, null, I.vegManchurian, 'Paneer Manchurian gravy served alongside aromatic rice.'],
  ['Paneer Manchurian With 2 Roti with Butter', 6, 149, null, I.vegManchurian, 'Paneer Manchurian served with 2 buttered rotis.'],
  ['Veg. Manchurian With Rice', 6, 149, null, I.vegManchurian, 'Classic veg Manchurian gravy combo with steamed rice.'],
  ['Veg. Manchurian With 2 Roti With Butter', 6, 149, null, I.vegManchurian, 'Veg Manchurian served with 2 soft buttered rotis.'],
  ['Veg. Thali', 6, 200, null, I.vegThali, 'Paneer, Dry Subzi, Dal, 4 Tawa Roti, Rice & Salad.', 'VALUE'],
  ['Special Thali', 6, 225, null, I.specialThali, 'Paneer, Dry Subzi, Dal, 4 Tawa Roti, Rice, Salad, Papad & Raita.', 'POPULAR'],
  ['Delux Thali', 6, 250, null, I.deluxThali, 'Paneer, Dry Subzi, Dal, 4 Tawa Roti, Rice, Salad, Papad, Raita & Sweet.', 'ROYAL'],

  // 7: Indian Aroma - Half / Full (fooding.pdf p8)
  ['Paneer Lababdar', 7, 150, 280, I.paneerLababdar, 'Velvety tomato-cashew gravy simmered with grated & cubed paneer.'],
  ['Paneer Do Pyaza', 7, 150, 280, I.kadhaiPaneer, 'Cottage cheese cooked with sweet caramelized double onions & spices.'],
  ['Paneer Butter Masala', 7, 150, 280, I.paneerButterMasala, 'Creamy makhani butter-tomato gravy with tender paneer cubes.', 'BESTSELLER'],
  ['Paneer Tikka Masala', 7, 150, 280, I.paneerTikkaMasala, 'Tandoor-roasted paneer tikka simmered in spiced masala gravy.'],
  ['Shahi Paneer', 7, 150, 280, I.paneerButterMasala, 'Royal rich saffron-cashew cream gravy with soft paneer cubes.'],
  ['Handi Paneer', 7, 150, 280, I.paneerLababdar, 'Slow-cooked earthen handi paneer in aromatic whole spice gravy.'],
  ['Kadhai Paneer', 7, 150, 280, I.kadhaiPaneer, 'Paneer tossed with crunchy capsicum, onions & freshly roasted kadhai masala.', 'POPULAR'],
  ['Mutter Paneer', 7, 150, 280, I.paneerLababdar, 'Home-style green peas & soft paneer in rich tomato-onion curry.'],
  ['Palak Paneer', 7, 150, 280, I.palakPaneer, 'Silky garlic-tempered spinach puree folded with fresh paneer cubes.'],
  ['Paneer Bhurji', 7, 180, 350, I.paneerLababdar, 'Scrambled fresh cottage cheese sautéed with onions, tomatoes & spices.'],
  ['Paneer Pasanda', 7, 180, 350, I.malaiKofta, 'Stuffed golden paneer triangles in rich royal almond-cashew gravy.'],
  ['Paneer Kali Mirch', 7, 180, 350, I.palakPaneer, 'Creamy white peppercorn & cashew gravy with tender paneer.'],

  // 8: Pulses - Half / Full (fooding.pdf p9)
  ['Dal Fry', 8, 130, 230, I.dalFry, 'Comforting yellow lentils tempered with onion, tomato & cumin.'],
  ['Dal Tadka', 8, 120, 220, I.dalTadka, 'Golden arhar dal topped with sizzling ghee, garlic & red chilli tadka.', 'CLASSIC'],
  ['Dal Handi', 8, 150, 280, I.dalMakhani, 'Slow-simmered lentils finished in handi with rich aromatic spices.'],
  ['Dal Makhani', 8, 150, 280, I.dalMakhani, 'Overnight slow-cooked black urad lentils finished with butter & cream.', 'BESTSELLER'],
  ['Chola Masala', 8, 120, 220, I.cholaMasala, 'Tangy spiced Punjabi chickpeas simmered with ginger & amchoor.'],
  ['Rajma Rasila', 8, 130, 240, I.rajmaRasila, 'Slow-cooked red kidney beans in thick spiced tomato-ginger gravy.'],

  // 9: Veg Main Course - Half / Full (fooding.pdf p10)
  ['Veg. Kofta', 9, 120, 220, I.malaiKofta, 'Crispy vegetable dumplings simmered in spiced onion-tomato curry.'],
  ['Malai Kofta', 9, 130, 250, I.malaiKofta, 'Melt-in-mouth paneer-khoya dumplings in velvety rich cashew gravy.', 'POPULAR'],
  ['Mix Veg.', 9, 150, 280, I.mixVeg, 'Seasonal garden vegetables tossed in homestyle Indian masala.'],
  ['Aloo Gobhi', 9, 80, 150, I.mixVeg, 'Dry-roasted cauliflower florets & potatoes with turmeric & ginger.'],
  ['Aloo Jeera', 9, 80, 150, I.dumAloo, 'Baby potatoes tossed in aromatic roasted cumin, amchoor & coriander.'],
  ['Aloo Parwal', 9, 100, 180, I.mixVeg, 'North Indian homestyle pointed gourd & potato masala.'],
  ['Dum Aloo', 9, 100, 120, I.dumAloo, 'Slow-cooked spiced baby potatoes in rich aromatic gravy.'],
  ['Kashmiri Dum Aloo', 9, 120, 220, I.dumAloo, 'Baby potatoes simmered in rich Kashmiri fennel & yogurt gravy.'],
  ['Banarsi Dum Aloo', 9, 120, 220, I.dumAloo, 'Stuffed & spiced Banarasi-style baby potatoes in tangy tomato gravy.'],

  // 10: Rice & Biryani - Half / Full (BEVERAGES (3.pdf p4)
  ['Plain Rice', 10, 70, 125, I.plainRice, 'Fluffy steamed long-grain basmati rice.'],
  ['Jeera Rice', 10, 80, 150, I.jeeraRice, 'Fragrant basmati rice tempered with roasted cumin & ghee.', 'POPULAR'],
  ['Veg Pulao', 10, 100, 180, I.vegBiryani, 'Aromatic basmati rice cooked with garden vegetables & mild spices.'],
  ['Veg Biryani', 10, 120, 220, I.vegBiryani, 'Fragrant saffron-infused vegetable dum biryani with mint & spices.', 'BESTSELLER'],
  ['Matar Biryani', 10, 120, 220, I.vegBiryani, 'Aromatic basmati biryani layered with green peas & whole spices.'],

  // 11: Tawa & Tandoor Breads (BEVERAGES (3.pdf p3 + fooding.pdf p11)
  ['Tawa Roti', 11, 15, null, I.tawaRoti, 'Soft whole-wheat phulka roti cooked fresh on tawa.'],
  ['Butter Tawa Roti', 11, 20, null, I.tawaRoti, 'Hot whole-wheat tawa roti brushed generously with butter.'],
  ['Lachha Paratha', 11, 40, null, I.lachhaParatha, 'Crisp multi-layered flaky whole-wheat paratha.'],
  ['Aloo Paratha', 11, 50, null, I.alooParatha, 'Golden stuffed spiced potato paratha served with curd & pickle.', 'POPULAR'],
  ['Gobhi Paratha', 11, 60, null, I.alooParatha, 'Stuffed spiced cauliflower paratha served with curd & pickle.'],
  ['Paneer Paratha', 11, 70, null, I.alooParatha, 'Crisp paratha stuffed with grated spiced paneer, curd & pickle.'],
  ['Mix Paratha', 11, 80, null, I.lachhaParatha, 'Stuffed mixed vegetable & paneer paratha cooked golden.'],
  ['Seasonal Paratha', 11, 80, null, I.lachhaParatha, 'Chef’s fresh seasonal stuffed paratha served hot.'],
  ['Tandoori Roti', 11, 20, null, I.tawaRoti, 'Crisp charcoal-baked clay tandoor whole-wheat roti.'],
  ['Butter Tandoori Roti', 11, 25, null, I.tawaRoti, 'Tandoori roti finished with melted Amul butter.'],
  ['Plain Naan', 11, 40, null, I.butterNaan, 'Soft pillowy clay-oven leavened flatbread.'],
  ['Butter Naan', 11, 50, null, I.butterNaan, 'Warm blistered tandoori naan brushed with melted butter.', 'BESTSELLER'],
  ['Missi Roti', 11, 50, null, I.tawaRoti, 'Spiced gram-flour & whole-wheat tandoori missi roti.'],
  ['Aloo Kulcha', 11, 50, null, I.butterNaan, 'Soft tandoori kulcha stuffed with spiced mashed potatoes & coriander.'],

  // 12: Desserts & Ice Cream (fooding.pdf p12)
  ['Vanilla Ice Cream', 12, 30, null, I.vanillaIceCream, 'Classic creamy vanilla bean ice cream scoop.'],
  ['Chocolate Ice Cream', 12, 35, null, I.chocolateIceCream, 'Rich velvety dark chocolate ice cream scoop.'],
  ['Kesar Pista Ice Cream', 12, 50, null, I.kesarPistaIceCream, 'Traditional saffron & roasted pistachio creamy ice cream.'],
  ['Butter Scotch Ice Cream', 12, 35, null, I.butterscotchIceCream, 'Crunchy caramel praline butterscotch ice cream.'],
  ['Gulab Jamun', 12, 45, null, I.gulabJamun, 'Warm melt-in-mouth khoya dumplings soaked in rose-cardamom syrup.', 'CLASSIC'],
  ['Shahi Tukda', 12, 50, null, I.shahiTukda, 'Royal Lucknowi fried bread pudding soaked in saffron rabri & nuts.', 'LUCKNOW SPECIAL'],
];

const M = RAW_MENU.map(([n, c, p, pFull, img, desc, badge, mrp], id) => ({
  id, n, c, p, pFull, img, desc, badge: badge || '', mrp: !!mrp, size: 'half'
}));

// Hero wheel: 6 signature dishes matching exact menu items (with menu index lookup)
const findId = name => M.findIndex(m => m.n === name);
const H = [
  ['Paneer', 'Butter Masala', 'Creamy slow-simmered tomato-cashew makhani gravy loaded with soft cottage cheese cubes.', 'Rich, buttery, aromatic', findId('Paneer Butter Masala'), I.paneerButterMasala, '#ff8a1f', '45443', 'Indian Aroma', '🍅 Makhani,Slow simmered;🧈 Butter,Creamy finish;🧀 Fresh Paneer,Soft cubes'],
  ['Paneer', 'Tikki Burger', 'Crispy golden spiced paneer patty layered with melted cheddar, lettuce and tandoori mayo.', 'Crunchy, cheesy, bold', findId('Paneer Tikki Burger'), I.paneerTikkiBurger, '#4fd36a', '35443', 'Chef Special', '🧀 Spiced Paneer,Crispy patty;🥬 Fresh Greens,Brioche bun;🌶️ Tandoori Mayo,House dip'],
  ['Margherita', 'Pizza', 'Freshly baked golden crust topped with tangy herb tomato sauce, mozzarella and sweet basil.', 'Cheesy, crisp, classic', findId('Margherita Pizza'), I.margheritaPizza, '#ff1f62', '24434', 'Stone Baked', '🍅 San Marzano,Herb sauce;🧀 Mozzarella,Bubbly melt;🌿 Fresh Basil,Aromatic'],
  ['Chhola', 'Bhatura', 'Fluffy golden puffed bhaturas paired with tangy spiced Punjabi chickpeas, onion and pickle.', 'Fluffy, tangy, hearty', findId('Chhola Bhatura'), I.chholaBhatura, '#e9ac00', '34544', 'All-Day Favourite', '🫓 Puffed Bhatura,Hot & crisp;🍲 Pindi Chhole,Slow spiced;🍋 Tangy Pickle,House side'],
  ['Veg', 'Chowmein', 'High-flame wok-tossed noodles with crisp julienned veggies, soy glaze and spring onions.', 'Smoky, crisp, savoury', findId('Veg Chowmein'), I.vegChowmein, '#19c3b1', '34453', 'Wok Fired', '🥢 Hakka Noodles,High flame;🥕 Crisp Veggies,Fresh julienne;🧄 Soy Garlic,Wok aroma'],
  ['Chilled', 'Cold Coffee', 'Smooth café-style blended cold coffee finished with rich foam and roasted espresso notes.', 'Creamy, chilled, bold', findId('Cold Coffee'), I.coldCoffee, '#a56bff', '13532', 'Cooler Favourite', '☕ Arabica Roast,Chilled blend;🥛 Thick Foam,Velvet top;🧊 Ice Cold,Freshly spun'],
];

const ADDONS = [
  ['Extra Butter / Ghee', 25],
  ['Extra Cheese Slice / Mozzarella', 35],
  ['Mint Chutney & Masala Onion', 20],
  ['Boondi Raita Cup', 45],
  ['Roasted Papad (2 pc.)', 25],
  ['Ice Cream Scoop Add-on', 35],
];

let h = 0, cart = {}, cat = -1, ch = 0, o = 0, disc = 0, orderMode = 'Dine-in', promoCode = '', promoMsg = '';
const PROMOS = {
  THALI20: [20, 60, 200],
  WOK20: [20, 80, 249],
  BITE40: [0, 40, 220],
  CHILL30: [0, 30, 199],
  FIRST20: [20, 100, 199],
};
const rupee = v => '₹' + v.toLocaleString('en-IN');
const oid = 'KR-' + (1000 + Math.random() * 9000 | 0);

function S(i) {
  h = i;
  let k = ((h % 6) + 6) % 6;
  let [a, b, d, f, mIdx, img, col, v, label, tags] = H[k];
  let item = M[mIdx];
  let priceLabel = item.pFull ? `Half ${rupee(item.p)} · Full ${rupee(item.pFull)}` : rupee(item.p);
  $('info').innerHTML = `
    <small>🌿 The Kitchen Retreat · Hotel · Restaurant · Banquet<br><br><span style="color:var(--y)">0${k + 1}</span> / 06 ——— ${label}</small>
    <h1>${a}<span>${b}</span></h1>
    <p>${d}</p>
    <i>${f}</i>
    <div class="meter">${['Spice', 'Crunch', 'Rich', 'Aroma', 'Tang'].map((t, j) => `<div>${t}<em style="--v:${v[j] * 20}%"></em></div>`).join('')}</div>
    <div class="row">
      <span class="a" style="font-size:32px">${priceLabel}</span>
      <button type="button" class="y" onclick="T(${mIdx})">Add-ons +</button>
      <button type="button" onclick="add(${mIdx})">Quick add</button>
    </div>
    <div class="row">
      <button type="button" class="round" onclick="S(h-1)" aria-label="Previous dish">←</button>
      ${H.map((_, j) => `<button type="button" class="dot ${j == k ? 'on' : ''}" onclick="go(${j})" aria-label="Dish ${j + 1}"></button>`).join('')}
      <button type="button" class="round" onclick="S(h+1)" aria-label="Next dish">→</button>
    </div>`;

  [...$('dishes').children].forEach((e, j) => {
    let r = 142 + (j - h) * 60;
    e.style.transform = `rotate(${r}deg) translateX(317px) rotate(${-r}deg) scale(${j == k ? 1 : .52})`;
    e.classList.toggle('on', j == k);
    e.style.setProperty('--g', col + 'cc');
  });
  $('ring').style.transform = `rotate(${-h * 60}deg)`;
  $('top').onclick = () => T(mIdx);
  $('tags').innerHTML = tags.split(';').map((t, j) => {
    let [n, x] = t.split(',');
    return `<div class="tag" style="left:${[1090, 1190, 1110][j]}px;top:${[466, 619, 765][j]}px">${n}<small>${x}</small></div>`;
  }).join('');
}

function go(j) {
  let k = ((h % 6) + 6) % 6, d = ((j - k + 9) % 6) - 3;
  S(h + d);
}

$('dishes').innerHTML = H.map((x, j) =>
  `<img class="dish" width="322" height="322" alt="${x[0]} ${x[1]}" src="${x[5]}" ${j === 0 ? 'fetchpriority="high"' : 'fetchpriority="low"'} onclick="go(${j})">`
).join('');

let last = 0;
$('plate').addEventListener('wheel', e => {
  e.preventDefault();
  if (Date.now() - last < 700 || Math.abs(e.deltaY) < 8) return;
  last = Date.now();
  S(h + Math.sign(e.deltaY));
}, { passive: false });

let ty;
$('plate').ontouchstart = e => ty = e.touches[0].clientX;
$('plate').ontouchend = e => {
  let d = ty - e.changedTouches[0].clientX;
  if (Math.abs(d) > 40) S(h + Math.sign(d));
};

function fit() {
  let w = document.documentElement.clientWidth, z = Math.min(w / 1470, 1.22);
  $('stage').style.transform = `translateX(-50%) scale(${z})`;
  $('home').style.height = w > 800 ? 806 * z + 'px' : 'auto';
  $('home').style.setProperty('--m', Math.min(w / 770, .64));
}
addEventListener('resize', fit);
fit();

function itemUnitPrice(m, sz) {
  return (sz === 'full' && m.pFull) ? m.pFull : m.p;
}

function add(i, q = 1, x = 0, sz) {
  let m = M[i];
  let chosen = sz || (m.pFull ? m.size : 'std');
  let k = `${i}|${x}|${chosen}`;
  cart[k] = (cart[k] || 0) + q;
  if (cart[k] < 1) delete cart[k];
  draw();
  if (q > 0) fly(m.img);
}

function qty(i) {
  return Object.entries(cart).reduce((a, [k, q]) => a + (+k.split('|')[0] === i ? q : 0), 0);
}

function less(i) {
  let k = Object.keys(cart).filter(k => +k.split('|')[0] === i).pop();
  if (!k) return;
  let [id, x, sz] = k.split('|');
  add(+id, -1, +x, sz);
}

function setSize(i, sz) {
  M[i].size = sz;
  list();
}

function stepKey(k, delta) {
  cart[k] = (cart[k] || 0) + delta;
  if (cart[k] < 1) delete cart[k];
  draw();
}

function setOrderMode(mode) {
  orderMode = mode;
  draw();
}

function applyPromoCode(code) {
  let c = (code || '').trim().toUpperCase();
  if (!c) {
    promoCode = '';
    disc = 0;
    promoMsg = '';
    draw();
    return;
  }
  if (PROMOS[c]) {
    promoCode = c;
    disc = PROMOS[c];
    let sub = Object.entries(cart).reduce((acc, [k, q]) => {
      let [iStr, xStr, sz] = k.split('|');
      return acc + (itemUnitPrice(M[+iStr], sz) + +xStr) * q;
    }, 0);
    promoMsg = sub >= disc[2]
      ? `Promo ${c} applied!`
      : `Add ${rupee(disc[2] - sub)} more to unlock ${c}.`;
  } else {
    promoMsg = `Invalid code "${c}". Try THALI20, WOK20, BITE40 or CHILL30.`;
  }
  draw();
}

function openTableDrawer() {
  renderDrawer();
  const drw = $('table-drawer');
  if (!drw.open) drw.showModal();
}

function closeTableDrawer() {
  const drw = $('table-drawer');
  if (drw.open) drw.close();
}

function proceedCheckout() {
  let n = Object.values(cart).reduce((a, b) => a + b, 0);
  if (!n) {
    closeTableDrawer();
    location.hash = 'menu';
    return;
  }
  closeTableDrawer();
  info(
    `Order ${oid} (${orderMode})`,
    'Your table summary is ready! Call +91 88082 44816, +91 91406 47633 or +91 78498 92371 to confirm your order with The Kitchen Retreat.'
  );
}

function renderDrawer() {
  const drw = $('table-drawer');
  if (!drw) return;
  let s = 0, n = 0;
  let rows = Object.entries(cart).map(([k, q]) => {
    let [iStr, xStr, sz] = k.split('|');
    let i = +iStr, x = +xStr, m = M[i];
    let unit = itemUnitPrice(m, sz) + x;
    let v = unit * q;
    s += v; n += q;
    let szTag = m.pFull ? ` (${sz === 'full' ? 'Full' : 'Half'})` : '';
    let eachLabel = m.mrp && x === 0 ? `On MRP (~${rupee(unit)} each)` : `${rupee(unit)} each`;
    return `
      <div class="drw-item">
        <img src="${m.img}" alt="${m.n}" width="54" height="54">
        <div class="drw-item-info">
          <b>${m.n}${szTag}${x ? ' + add-ons' : ''}</b>
          <small>${eachLabel}</small>
        </div>
        <div class="drw-item-right">
          <strong>${rupee(v)}</strong>
          <div class="drw-qty">
            <button type="button" onclick="stepKey('${k}',-1)" aria-label="Remove one ${m.n}">−</button>
            <span>${q}</span>
            <button type="button" onclick="stepKey('${k}',1)" aria-label="Add one ${m.n}">+</button>
          </div>
        </div>
      </div>`;
  }).join('');

  let off = disc && s >= disc[2] ? (disc[0] ? Math.min(disc[1], Math.round(s * disc[0] / 100)) : disc[1]) : 0;
  let gst = Math.round((s - off) * .05);
  let total = Math.max(0, s - off + gst);

  drw.innerHTML = `
    <div class="drw-head">
      <h2>MY TABLE <span>(${n})</span></h2>
      <button type="button" class="drw-close" onclick="closeTableDrawer()" aria-label="Close my table">✕</button>
    </div>
    <div class="drw-modes" role="tablist" aria-label="Order type">
      ${['Dine-in', 'Pickup'].map(m =>
        `<button type="button" role="tab" aria-selected="${orderMode === m}" class="${orderMode === m ? 'on' : ''}" onclick="setOrderMode('${m}')">${m.toUpperCase()}</button>`
      ).join('')}
    </div>
    <div class="drw-items">
      ${n ? rows : `<div class="drw-empty"><p>Your table is currently empty.</p><button type="button" class="y" onclick="closeTableDrawer();location.hash='menu'">Browse menu →</button></div>`}
    </div>
    <div class="drw-foot">
      <form class="drw-promo" id="drw-promo-form">
        <input id="drw-promo-in" value="${promoCode}" placeholder="THALI20 / WOK20 / BITE40" aria-label="Promo code">
        <button type="submit">APPLY</button>
      </form>
      <div class="drw-promo-msg">${promoMsg}</div>
      <div class="drw-line"><span>Subtotal</span><span>${rupee(s)}</span></div>
      <div class="drw-line"><span>Discount</span><span>−${rupee(off)}</span></div>
      <div class="drw-line"><span>GST (5%)</span><span>${rupee(gst)}</span></div>
      <div class="drw-total"><span>To pay</span><b>${rupee(total)}</b></div>
      <button type="button" class="drw-cta" onclick="proceedCheckout()">PROCEED TO CHECKOUT →</button>
    </div>`;

  $('drw-promo-form').onsubmit = e => {
    e.preventDefault();
    applyPromoCode($('drw-promo-in').value);
  };
}

function draw() {
  let s = 0, n = 0;
  let l = Object.entries(cart).map(([k, q]) => {
    let [iStr, xStr, sz] = k.split('|');
    let i = +iStr, x = +xStr, m = M[i];
    let unit = itemUnitPrice(m, sz) + x;
    let v = unit * q;
    s += v; n += q;
    let szTag = m.pFull ? ` (${sz === 'full' ? 'Full' : 'Half'})` : '';
    return `<div class="line"><span>${q} × ${m.n}${szTag}${x ? ' + add-ons' : ''}</span><b>${m.mrp && x === 0 ? 'On MRP (~' + rupee(v) + ')' : rupee(v)}</b></div>`;
  }).join('');

  let off = disc && s >= disc[2] ? (disc[0] ? Math.min(disc[1], Math.round(s * disc[0] / 100)) : disc[1]) : 0;
  let g = Math.round((s - off) * .05);
  $('n').textContent = $('pre').textContent = n;

  $('cart').innerHTML = `
    <div class="th">
      <small>— ${n} ITEMS</small>
      <h3>Your table</h3>
      <button type="button" onclick="cart={};promoCode='';disc=0;promoMsg='';draw()">Clear table</button>
      <div class="meta">
        <div><small>ORDER</small>${oid}</div>
        <div><small>TYPE</small>${orderMode}</div>
        <div><small>ETA</small>15–20 min</div>
      </div>
    </div>
    <div class="sca"></div>
    <div class="tb">${n ? l + `
      <div class="line"><span>Subtotal</span><b>${rupee(s)}</b></div>
      ${off ? `<div class="line"><span>Discount</span><b>−${rupee(off)}</b></div>` : ''}
      <div class="line" style="align-items:end"><span>Total incl. 5% GST</span><span class="a" style="font-size:32px;color:#c4004a">${rupee(s - off + g)}</span></div>
      <button type="button" class="y" onclick="openTableDrawer()">Proceed to checkout →</button>
      <div class="bar"></div>` : 'Your table is empty. Add any dish or drink to start.'}
    </div>`;

  let ids = [...new Set(Object.keys(cart).map(k => +k.split('|')[0]))].slice(-4);
  [...$('pl').querySelectorAll('img')].forEach(e => { if (!ids.includes(+e.dataset.i)) e.remove(); });
  ids.forEach(i => {
    if ($('pl').querySelector(`[data-i="${i}"]`)) return;
    let used = [...$('pl').querySelectorAll('img')].map(e => +e.dataset.s);
    let p = [0, 1, 2, 3].find(p => !used.includes(p));
    let e = document.createElement('img');
    e.src = M[i].img;
    e.alt = M[i].n;
    e.width = 172;
    e.height = 172;
    e.dataset.i = i;
    e.dataset.s = p;
    e.style.cssText = `left:${p % 2 ? 274 : 58}px;top:${p > 1 ? 288 : 72}px`;
    $('pl').append(e);
  });
  renderDrawer();
  list();
}

let pt;
addEventListener('click', e => { if (!e.target.closest('dialog')) pt = [e.clientX, e.clientY]; }, true);

function fly(src) {
  let r = $('pl').getBoundingClientRect();
  if (!pt || r.bottom < 0 || r.top > innerHeight) return;
  let f = document.createElement('img');
  f.src = src; f.alt = ''; f.className = 'fly';
  f.style.cssText = `left:${pt[0] - 30}px;top:${pt[1] - 30}px`;
  document.body.append(f);
  f.animate([{}, { transform: `translate(${r.left + r.width / 2 - pt[0]}px,${r.top + r.height / 2 - pt[1]}px) scale(2) rotate(360deg)`, opacity: .3 }], { duration: 800, easing: 'ease-in-out' }).onfinish = () => f.remove();
}

const row = m => {
  let i = m.id, n = qty(i);
  let activePrice = itemUnitPrice(m, m.size);
  let priceHtml = m.mrp
    ? `<span class="pr-note">On MRP</span>`
    : m.pFull
      ? `<div class="sz" role="group" aria-label="Portion size">
           <button type="button" class="${m.size === 'half' ? 'on' : ''}" onclick="setSize(${i},'half')">Half ${rupee(m.p)}</button>
           <button type="button" class="${m.size === 'full' ? 'on' : ''}" onclick="setSize(${i},'full')">Full ${rupee(m.pFull)}</button>
         </div>`
      : `<span>${rupee(activePrice)}</span>`;

  return `
    <div class="it">
      <img alt="${m.n}" src="${m.img}" width="68" height="68" loading="lazy">
      <div>
        <h3>
          <img src="images/icons/veg-mark.svg" alt="Vegetarian" class="veg-ic" width="14" height="14">
          ${m.n}
          ${m.badge ? `<mark>${m.badge}</mark>` : ''}
        </h3>
        <p>${m.desc}</p>
      </div>
      <span>
        ${priceHtml}
        ${n ? `<div class="qty"><button type="button" onclick="less(${i})" aria-label="Remove one">−</button>${n}<button type="button" onclick="add(${i})" aria-label="Add one">+</button></div>`
            : `<button type="button" class="y plus" onclick="add(${i})" aria-label="Add ${m.n}">+</button>`}
        <button type="button" class="top" onclick="T(${i})">+ Add-ons</button>
      </span>
    </div>`;
};

function list() {
  let q = $('q').value.trim().toLowerCase();
  $('cats').innerHTML = [
    `<button type="button" class="${cat < 0 ? 'on' : ''}" onclick="cat=-1;list()"><img src="images/icons/combos-thalis.svg" alt="" class="cat-ic" width="16" height="16">All (${M.length})</button>`,
    ...CATS.map((c, j) => `<button type="button" class="${cat === j ? 'on' : ''}" onclick="cat=${j};list()"><img src="${c.icon}" alt="" class="cat-ic" width="16" height="16">${c.name}</button>`)
  ].join('');
  let r = M.filter(m => (cat < 0 || m.c === cat) && (m.n.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || CATS[m.c].name.toLowerCase().includes(q))).map(row).join('');
  $('list').innerHTML = r || '<p style="padding:20px 0">No dishes match your search. Try paneer, burger, momos, dosa or cold coffee.</p>';
}
$('q').oninput = list;

function info(a, b) {
  $('dg').innerHTML = `<h3>${a}</h3><p style="margin:12px 0">${b}</p><form method="dialog" class="row"><button class="y">Close</button></form>`;
  $('dg').showModal();
}

function T(i) {
  let m = M[i];
  let base = itemUnitPrice(m, m.size);
  let sizeInfo = m.pFull ? ` (${m.size === 'full' ? 'Full' : 'Half'})` : '';
  $('dg').innerHTML = `
    <h3>${m.n}${sizeInfo}</h3>
    <p>${m.mrp ? 'On MRP' : 'Base price ' + rupee(base)}</p>
    ${ADDONS.map(t => `<label><input type="checkbox" value="${t[1]}"> ${t[0]} +₹${t[1]}</label>`).join('')}
    <form method="dialog" class="row">
      <button type="submit" class="y" id="modal-add-btn">Add to table</button>
      <button type="submit">Cancel</button>
    </form>`;
  $('modal-add-btn').onclick = () => add(i, 1, [...$('dg').querySelectorAll(':checked')].reduce((a, e) => a + +e.value, 0));
  $('dg').showModal();
}

$('track').onclick = () => info('Call The Kitchen Retreat', 'Need a live order update or takeaway? Call +91 88082 44816, +91 91406 47633 or +91 78498 92371.');
$('my-table-btn').onclick = openTableDrawer;
$('banquet-info-btn').onclick = () => info('Banquet & Birthday Celebrations', 'Celebrate birthdays, anniversaries and family get-togethers at our Jankipuram Banquet Hall. Call +91 88082 44816 for packages.');

// Flip-style Menu Book (Front Cover, 13 Menu Chapters with Full-Plate Prices Only, Chef's Tasting, Back Cover)
let shut = 1, busy = 0, bookIdx = -1;
const BOOK_EMBLEM = `<svg class="cov-emblem" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 28c0-8 6-14 14-14s14 6 14 14H18z" fill="#fbd11f"/><circle cx="32" cy="11" r="3" fill="#fbd11f"/><path d="M12 31h40c0 12-9 20-20 20S12 43 12 31z" fill="#fbd11f"/><path d="M22 39c6 4 14 4 20 0" fill="none" stroke="#8b1834" stroke-width="3" stroke-linecap="round"/></svg>`;
const front = `<div class="front-cov"><div class="front-top">${BOOK_EMBLEM}<div class="cov-kicker">THE</div><div class="cov-title">KITCHEN RETREAT</div><div class="cov-sub">The Menu</div><button type="button" class="cov-pill">TAP TO OPEN</button><div class="cov-est">EST. 2026 · LUCKNOW</div></div></div>`;
const backCov = `<div class="back-cov"><div class="ty">Thank you</div>${BOOK_EMBLEM}<div class="cov-kicker">THE</div><div class="cov-title">KITCHEN RETREAT</div><button type="button" class="cov-pill" onclick="event.stopPropagation();location.hash='menu'">OPEN MY TABLE</button></div>`;

const TASTING_COURSES = [
  'Paneer Pakoda & Mint Dip',
  'Hot & Sour Vegetable Soup',
  'Paneer Butter Masala',
  'Dal Makhani & Butter Naan',
  'Veg Dum Biryani & Raita',
  'Shahi Tukda & Cold Coffee',
];

const cov = c => {
  if (c === CATS.length) {
    return `<div class="cover chap-cov" style="background-image:linear-gradient(to top,rgba(15,4,8,.92),rgba(15,4,8,.35) 55%,transparent),url(${I.celebration})"><span class="ch-num">CHEF'S TABLE</span><span class="ch-title">THE TASTING</span></div>`;
  }
  const num = String(c + 1).padStart(2, '0');
  return `<div class="cover chap-cov" style="background-image:linear-gradient(to top,rgba(15,4,8,.92),rgba(15,4,8,.38) 55%,transparent),url(${CATS[c].cover})"><span class="script">Welcome to</span><span class="brand">THE KITCHEN RETREAT</span><span class="ch-num">CHAPTER ${num}</span><span class="ch-title">${CATS[c].name}</span></div>`;
};

const pg = c => {
  if (c === CATS.length) {
    return `<div class="page">
      <div class="pg-head"><h3>CHEF'S TASTING</h3><small>6 courses</small></div>
      <div class="pg-body">${TASTING_COURSES.map((t, idx) => `<div class="taste-row"><small>0${idx + 1}</small><b>${t}</b></div>`).join('')}</div>
      <div class="taste-foot">
        <div><span class="taste-price">₹699</span><small style="color:#6d5c61">per person</small></div>
        <button type="button" class="taste-btn" onclick="event.stopPropagation();location.hash='book'">RESERVE THE TASTING</button>
      </div>
      <div class="pg-foot">THE KITCHEN RETREAT · MENU</div>
    </div>`;
  }
  const items = M.filter(m => m.c === c);
  return `<div class="page">
    <div class="pg-head"><h3>${CATS[c].name}</h3><small>${items.length} ${items.length === 1 ? 'dish' : 'dishes'}</small></div>
    <div class="pg-body">${items.map(m => {
      // Remove half plate option in the book and keep full plate price
      const fullPrice = m.pFull ? m.pFull : m.p;
      const pr = m.mrp ? 'On MRP' : rupee(fullPrice);
      const szArg = m.pFull ? "'full'" : "'std'";
      return `<div class="pg-row">
        <div class="pg-info"><b>${m.n}</b><span>${m.desc}</span></div>
        <div class="pg-act"><strong>${pr}</strong><button type="button" class="pg-add" onclick="event.stopPropagation();add(${m.id},1,0,${szArg})" aria-label="Add ${m.n}">+</button></div>
      </div>`;
    }).join('')}</div>
    <div class="pg-foot">THE KITCHEN RETREAT · MENU</div>
  </div>`;
};

function sides(l, r) { $('bk').innerHTML = `<div class="side l">${l}</div><div class="side r">${r}</div>`; }
function tabs() {
  const pills = CATS.map((c, k) => `<button type="button" class="${!shut && bookIdx === k ? 'on' : ''}" onclick="book(${k})">${c.name}</button>`).join('')
    + `<button type="button" class="${!shut && bookIdx === CATS.length ? 'on' : ''}" onclick="book(${CATS.length})">Tasting</button>`;
  $('ch').innerHTML = `<button type="button" class="ch-nav prev" onclick="book(bookIdx-1)" aria-label="Previous page">←</button>`
    + `<div class="ch-pills">${pills}</div>`
    + `<button type="button" class="ch-nav next" onclick="book(bookIdx+1)" aria-label="Next page">→</button>`;
}

function book(j) {
  if (busy) return;
  const maxPage = CATS.length + 1; // -1 = Front Cover, 0..12 = Chapters, 13 = Tasting, 14 = Back Cover
  if (j < -1) j = maxPage;
  if (j > maxPage) j = -1;
  if (j === bookIdx) return;

  busy = 1;
  const old = bookIdx;
  const fwd = j > old && !(old === maxPage && j === -1);
  const b = $('bk');

  const leftOf = idx => idx === -1 ? '' : idx === maxPage ? backCov : cov(idx);
  const rightOf = idx => idx === -1 ? front : idx === maxPage ? '' : pg(idx);

  b.classList.remove('shut', 'back');
  if (j === -1) b.classList.add('shut');
  if (j === maxPage) b.classList.add('back');

  bookIdx = j;
  ch = Math.max(0, Math.min(CATS.length - 1, j));
  shut = (j === -1 || j === maxPage) ? 1 : 0;
  tabs();

  if (matchMedia('(max-width:700px)').matches) {
    sides(leftOf(bookIdx), rightOf(bookIdx));
    busy = 0;
    return;
  }

  if (fwd) sides(leftOf(old), rightOf(j));
  else sides(leftOf(j), rightOf(old));

  const f = document.createElement('div');
  f.className = 'leaf';
  f.style.cssText = fwd ? 'left:50%;transform-origin:left' : 'left:0;transform-origin:right';
  f.innerHTML = `<div class="side">${fwd ? rightOf(old) : leftOf(old)}</div><div class="side">${fwd ? leftOf(j) : rightOf(j)}</div>`;
  b.append(f);

  f.offsetWidth;
  f.style.transform = `rotateY(${fwd ? -180 : 180}deg)`;
  setTimeout(() => {
    sides(leftOf(bookIdx), rightOf(bookIdx));
    busy = 0;
  }, 1250);
}

$('bk').onclick = e => {
  const r = $('bk').getBoundingClientRect();
  if (bookIdx === -1) { book(0); return; }
  if (bookIdx === CATS.length + 1) { book(CATS.length); return; }
  book(bookIdx + (e.clientX < r.left + r.width / 2 ? -1 : 1));
};
$('bk').className = 'book shut';
sides('', front);
tabs();

// Deals / Offers
const O_ = [
  ["Chef's Special", 'Royal', 'Delux Thali', 'Complete feast: Paneer, Dry Subzi, Dal, 4 Tawa Roti, Rice, Salad, Papad, Raita & Sweet at ₹250.', 'THALI20', [20, 60, 200], I.deluxThali, '₹50 OFF'],
  ['Wok & Roll', 'Chinese', 'Combo Night', '20% off (up to ₹80) on orders above ₹249 across Chowmein, Chilli Paneer & Momos.', 'WOK20', [20, 80, 249], I.vegChowmein, '20%'],
  ['Oven Fresh', 'Pizza &', 'Burger Treat', '₹40 off on Burgers, Sandwiches & Pizzas above ₹220.', 'BITE40', [0, 40, 220], I.margheritaPizza, '₹40'],
  ['Chilled Hour', 'Shakes &', 'Cold Coffee', '₹30 off when your table reaches ₹199 on Shakes, Lassi & Cold Coffee.', 'CHILL30', [0, 30, 199], I.coldCoffee, '₹30'],
];
let ot;
function show() {
  let x = O_[o];
  $('cnt').textContent = `0${o + 1} / 04`;
  $('off').innerHTML = `
    <div>
      <i style="font:700 30px Caveat">${x[0]}</i>
      <h3 style="font-size:52px">${x[1]}</h3>
      <h3 style="font-size:26px;color:var(--y)">${x[2]}</h3>
      <p>${x[3]}</p>
      <div class="row">
        <button type="button" onclick="applyPromoCode('${x[4]}');this.textContent='Applied ✓'">${x[4]} · tap to apply</button>
        <button type="button" class="y" onclick="location.hash='menu'">Order now →</button>
      </div>
    </div>
    <div style="text-align:center"><img alt="${x[1]} ${x[2]}" src="${x[6]}" width="220" height="220" loading="lazy"><br><b class="a" style="font-size:30px">${x[7]} off</b></div>`;
}
function O(d) {
  clearTimeout(ot);
  o = (o + d + 4) % 4;
  if (d) {
    $('off').insertAdjacentHTML('beforeend', '<div class="wipe"><i></i><i></i><i></i></div>');
    setTimeout(show, 430);
  } else show();
  ot = setTimeout(() => O(1), 6000);
}
$('offer-prev').onclick = () => O(-1);
$('offer-next').onclick = () => O(1);

// Quick scroll strip — curated highlight dishes across all categories
const quickIds = [
  'Paneer Butter Masala', 'Kadhai Paneer', 'Dal Makhani', 'Chhola Bhatura',
  'Pav Bhaji', 'Masala Dosa', 'Margherita Pizza', 'Paneer Tikki Burger',
  'Veg Chowmein', 'Chilli Paneer Dry/Gravy', 'Veg. Momos', 'Veg Biryani',
  'Delux Thali', 'Butter Naan', 'Cold Coffee', 'Chocolate Shake', 'Gulab Jamun', 'Shahi Tukda'
].map(findId).filter(i => i >= 0);

const Q = quickIds.map(i => {
  let m = M[i];
  return `<figure tabindex="0" onclick="add(${i})"><img alt="${m.n}" src="${m.img}" width="76" height="76" loading="lazy"><br>${m.n}<b>${rupee(m.p)} +</b></figure>`;
}).join('');
$('quick').innerHTML = `<div class="track">${Q}${Q}</div>`;

// Featured Thali & Combo Cards
const FEATURED_COMBOS = [
  ['Value Meal', 'Veg. Thali', I.vegThali],
  ['Popular', 'Special Thali', I.specialThali],
  ['Royal Feast', 'Delux Thali', I.deluxThali],
  ['Combo Hit', 'Paneer Masala With Paratha (2 pcs.)', I.paneerButterMasala],
];
$('combos').innerHTML = FEATURED_COMBOS.map(([badge, name, img]) => {
  let i = findId(name);
  let m = M[i];
  return `
    <div class="card">
      <mark>${badge}</mark>
      <img alt="${m.n}" src="${img}" width="320" height="180" loading="lazy">
      <h3>${m.n}</h3>
      <p>${m.desc}</p>
      <div class="row" style="justify-content:space-between">
        <b class="a" style="font-size:26px;color:#c4004a">${rupee(m.p)}</b>
        <span>
          <button type="button" style="background:#1c0c11;color:#fff" onclick="T(${i})">Add-ons</button>
          <button type="button" class="y" onclick="add(${i})" aria-label="Add ${m.n}">+</button>
        </span>
      </div>
    </div>`;
}).join('');

// Dining Accordion
$('acc').innerHTML = [
  [I.coldCoffee, 'Cold Coffee & Shakes'],
  [I.kadhaiPaneer, 'Indian Aroma Curries'],
  [I.paneerTikkiBurger, 'Burgers & Sandwiches'],
  [I.margheritaPizza, 'Stone-Baked Pizzas'],
  [I.vegMomos, 'Indo-Chinese Wok'],
  [I.celebration, 'Banquet & Parties'],
].map((a, j) => `<div class="${j ? '' : 'on'}" tabindex="0" style="background-image:url(${a[0]})"><span class="a">${a[1]}</span></div>`).join('');
$('acc').onmouseover = $('acc').onclick = $('acc').onfocusin = e => {
  let d = e.target.closest('#acc>div');
  if (d) [...$('acc').children].forEach(x => x.classList.toggle('on', x == d));
};

// Coolers & Beverages Scroller (all from BEVERAGES (3.pdf)
const COOLER_CARDS = [
  [I.coldCoffee, 'Cold Coffee'],
  [I.coldCoffeeIceCream, 'Cold Coffee (With Ice Cream)'],
  [I.vanillaShake, 'Vanilla Shake'],
  [I.strawberryShake, 'Strawberry Shake'],
  [I.chocolateShake, 'Chocolate Shake'],
  [I.sweetLassi, 'Lassi'],
  [I.coldDrinks, 'Cold Drinks (Per Glass)'],
  [I.masalaTea, 'Tea (Special)'],
];
$('del').innerHTML = COOLER_CARDS.map(([img, name], j) => {
  let i = findId(name);
  let m = M[i];
  return `
    <div class="dr">
      <b>0${j + 1}</b>
      <div style="background-image:linear-gradient(#0000 50%,#000b),url(${img})">
        <span class="a">${m.n}</span>
        <span>${rupee(m.p)}</span>
      </div>
      <button type="button" class="y" aria-label="Add ${m.n}" onclick="add(${i})">+</button>
    </div>`;
}).join('');

// Reservation Chips & Controls
let g = 2;
function G(d) {
  g = Math.max(1, Math.min(30, g + d));
  $('g').textContent = g + (g > 1 ? ' guests' : ' guest');
}
$('guest-less').onclick = () => G(-1);
$('guest-more').onclick = () => G(1);

const chip = (id, l) => {
  $(id).innerHTML = l.map(x => `<button type="button">${x}</button>`).join('');
  $(id).onclick = e => {
    let b = e.target.closest('button');
    if (!b) return;
    [...$(id).children].forEach(c => c.classList.toggle('on', c == b));
  };
};
chip('dates', [...Array(14)].map((_, j) => {
  let d = new Date(); d.setDate(d.getDate() + j);
  return `<small>${j ? d.toLocaleDateString('en-GB', { weekday: 'short' }) : 'Today'}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-GB', { month: 'short' })}</small>`;
}));
chip('times', [...Array(22)].map((_, j) => {
  let hr = 11 + (j >> 1);
  let disp = hr > 12 ? hr - 12 : hr;
  return `${disp}:${j % 2 ? '30' : '00'} ${hr >= 12 ? 'PM' : 'AM'}`;
}));

let sl = 0;
const RES_PICS = [I.dining, I.celebration, I.counter, I.exterior];
const sh = () => $('pic').style.backgroundImage = `linear-gradient(#0000 50%,#000b),url(${RES_PICS[sl]})`;
sh();
setInterval(() => { sl = (sl + 1) % RES_PICS.length; sh(); }, 4000);

const cl = v => Math.max(0, Math.min(1, v));
let cur = 0;
(function tick() {
  let H_ = innerHeight, r = $('ser').getBoundingClientRect(), t = cl((H_ - r.top) / (H_ + r.height * .4));
  cur += (t - cur) * .07;
  let still = matchMedia('(prefers-reduced-motion:reduce)').matches, p = still ? .5 : cur, w = cl(p * 2.2);
  $('big').style.transform = `translateX(${(w - 1) * 40}vw)`;
  $('big').style.opacity = w;
  $('big2').style.transform = `translateX(${(1 - cl(p * 1.8)) * 30}vw)`;
  let max = Math.max(0, $('del').scrollWidth - document.documentElement.clientWidth);
  $('del').style.transform = `translateX(${-cl((p - .25) / .75) * max}px)`;
  [...$('del').children].forEach((c, j) => {
    let e = still ? 1 : cl(p * 3 - .3 - j * .12);
    c.style.transform = `translateY(${(1 - e) * 220 + (j % 2 ? 22 : 0)}px) rotate(${(j % 2 ? 1 : -1) * (4 + (1 - e) * 10)}deg)`;
  });
  let k = $('kitchen').getBoundingClientRect();
  $('kitchen').style.transform = `scale(${still ? 1 : .9 + .1 * cl((H_ - k.top) / (H_ * .7))})`;
  requestAnimationFrame(tick);
})();

$('plate').animate([{ transform: 'translateY(-200px) scale(.5) rotate(-90deg)', opacity: 0 }, {}], { duration: matchMedia('(max-width:800px)').matches ? 0 : 1400, easing: 'ease-out' });

$('strip').innerHTML = [
  I.paneerButterMasala, I.vegBurger, I.margheritaPizza, I.coldCoffee,
  I.chholaBhatura, I.vegChowmein, I.deluxThali, I.gulabJamun
].map(src => `<img alt="" src="${src}" width="190" height="130" loading="lazy">`).join('');

$('kitchen').style.setProperty('--b', `url(${I.dining})`);
document.querySelectorAll('[data-m]').forEach(e => e.innerHTML = `<div>${e.dataset.m.repeat(6)}</div><div>${e.dataset.m.repeat(6)}</div>`);

$('rf').onsubmit = e => {
  e.preventDefault();
  if (document.querySelectorAll('.chips .on').length < 2) {
    $('ok').textContent = 'Pick a date & time first';
    return;
  }
  $('ok').textContent = 'Request noted! Call +91 88082 44816 or +91 91406 47633 to confirm immediately.';
};
$('jf').onsubmit = e => {
  e.preventDefault();
  info('Thank you!', 'For instant table, banquet or takeaway offers, contact +91 88082 44816.');
};

S(0);
O(0);
draw();
$('pl').insertAdjacentHTML('beforeend', `<button type="button" onclick="$('q').focus()">+ ADD MORE</button>`);

const nv = document.querySelector('nav'), LK = [...nv.querySelectorAll('a:not(.l)')];
function spy() {
  let curHash = '#home', bestTop = -Infinity;
  LK.forEach(a => {
    let e = document.querySelector(a.hash);
    if (!e) return;
    let top = e.getBoundingClientRect().top;
    if (top < 200 && top > bestTop) {
      bestTop = top;
      curHash = a.hash;
    }
  });
  LK.forEach(a => a.classList.toggle('on', a.hash === curHash));
  nv.classList.toggle('lt', $('home').getBoundingClientRect().bottom < 0);
}
addEventListener('scroll', spy);
spy();
