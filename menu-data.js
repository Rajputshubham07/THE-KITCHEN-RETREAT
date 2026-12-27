const ASSET_BASE = window.ASSET_BASE || '';
const asset = p => ASSET_BASE + p;

const I = {
  // Beverages
  masalaTea: asset('images/masala-tea.jpg'),
  hotCoffee: asset('images/hot-coffee.jpg'),
  coldCoffee: asset('images/cold-coffee.jpg'),
  coldCoffeeIceCream: asset('images/cold-coffee-ice-cream.jpg'),
  coldDrinks: asset('images/cold-drinks.jpg'),
  mineralWater: asset('images/mineral-water.jpg'),
  vanillaShake: asset('images/vanilla-shake.jpg'),
  strawberryShake: asset('images/strawberry-shake.jpg'),
  chocolateShake: asset('images/chocolate-shake.jpg'),
  sweetLassi: asset('images/sweet-lassi.jpg'),

  // Soups
  tomatoSoup: asset('images/tomato-soup.jpg'),
  hotAndSourSoup: asset('images/hot-and-sour-soup.jpg'),
  sweetCornSoup: asset('images/sweet-corn-soup.jpg'),
  manchowSoup: asset('images/hot-and-sour-soup.jpg'),

  // Snacks & Small Bites
  paneerPakoda: asset('images/paneer-pakoda.jpg'),
  springRoll: asset('images/spring-roll.jpg'),
  frenchFries: asset('images/french-fries.jpg'),
  paneer65: asset('images/paneer-65.jpg'),
  pavBhaji: asset('images/pav-bhaji.jpg'),
  chholaBhatura: asset('images/chhola-bhatura.jpg'),
  vegMaggi: asset('images/veg-maggi.jpg'),
  masalaDosa: asset('images/masala-dosa.jpg'),

  // Burgers, Sandwiches & Pizzas
  vegBurger: asset('images/veg-burger.jpg'),
  alooTikkiBurger: asset('images/aloo-tikki-burger.jpg'),
  doubleDeckerBurger: asset('images/double-decker-burger.jpg'),
  paneerTikkiBurger: asset('images/paneer-tikki-burger.jpg'),
  vegSandwich: asset('images/veg-sandwich.jpg'),
  cheeseSandwich: asset('images/veg-sandwich.jpg'),
  paneerSandwich: asset('images/veg-sandwich.jpg'),
  margheritaPizza: asset('images/margherita-pizza.jpg'),
  paneerTikkaPizza: asset('images/paneer-tikka-pizza.jpg'),
  cornCapsicumPizza: asset('images/corn-capsicum-pizza.jpg'),

  // Chinese
  vegChowmein: asset('images/veg-chowmein.jpg'),
  chilliPaneer: asset('images/paneer-65.jpg'),
  vegManchurian: asset('images/paneer-65.jpg'),
  vegFriedRice: asset('images/veg-fried-rice.jpg'),
  honeyChilliPotato: asset('images/paneer-65.jpg'),
  vegMomos: asset('images/veg-momos.jpg'),
  friedMomos: asset('images/veg-momos.jpg'),

  // Combos, Thalis & Indian Mains
  vegThali: asset('images/veg-thali.jpg'),
  specialThali: asset('images/special-thali.jpg'),
  deluxThali: asset('images/delux-thali.jpg'),
  paneerButterMasala: asset('images/paneer-butter-masala.jpg'),
  paneerLababdar: asset('images/paneer-lababdar.jpg'),
  paneerTikkaMasala: asset('images/paneer-tikka-masala.jpg'),
  kadhaiPaneer: asset('images/kadhai-paneer.jpg'),
  palakPaneer: asset('images/kadhai-paneer.jpg'),
  dalFry: asset('images/dal-fry.jpg'),
  dalTadka: asset('images/dal-tadka.jpg'),
  dalMakhani: asset('images/dal-makhani.jpg'),
  cholaMasala: asset('images/chola-masala.jpg'),
  rajmaRasila: asset('images/dal-makhani.jpg'),
  malaiKofta: asset('images/paneer-butter-masala.jpg'),
  mixVeg: asset('images/mix-veg.jpg'),
  dumAloo: asset('images/paneer-lababdar.jpg'),

  // Rice, Breads & Desserts
  plainRice: asset('images/plain-rice.jpg'),
  jeeraRice: asset('images/jeera-rice.jpg'),
  vegBiryani: asset('images/veg-biryani.jpg'),
  tawaRoti: asset('images/tawa-roti.jpg'),
  lachhaParatha: asset('images/lachha-paratha.jpg'),
  alooParatha: asset('images/lachha-paratha.jpg'),
  butterNaan: asset('images/butter-naan.jpg'),
  vanillaIceCream: asset('images/ice-cream-sundae.jpg'),
  chocolateIceCream: asset('images/ice-cream-sundae.jpg'),
  kesarPistaIceCream: asset('images/ice-cream-sundae.jpg'),
  butterscotchIceCream: asset('images/ice-cream-sundae.jpg'),
  iceCreamSundae: asset('images/ice-cream-sundae.jpg'),
  gulabJamun: asset('images/gulab-jamun.jpg'),
  shahiTukda: asset('images/gulab-jamun.jpg'),

  // Restaurant spaces
  dining: asset('images/restaurant-dining.jpg'),
  celebration: asset('images/restaurant-celebration.jpg'),
  counter: asset('images/restaurant-counter.jpg'),
  exterior: asset('images/restaurant-exterior.jpg'),
  logo: asset('images/kitchen-retreat-logo.jpg'),
  pureVeg: asset('images/pure-veg-logo.svg'),
  bookBottom: asset('images/book-cover-bottom.jpg'),
  vegMark: asset('images/icons/veg-mark.svg'),
  allIcon: asset('images/icons/combos-thalis.svg'),
};

const CATS = [
  { name: 'Beverages', icon: asset('images/icons/beverages.svg'), cover: I.coldCoffee },
  { name: 'Soups', icon: asset('images/icons/soups.svg'), cover: I.tomatoSoup },
  { name: 'Snacks', icon: asset('images/icons/snacks.svg'), cover: I.paneerPakoda },
  { name: 'Small Bites', icon: asset('images/icons/small-bites.svg'), cover: I.pavBhaji },
  { name: 'Burgers, Sandwiches & Pizzas', icon: asset('images/icons/burgers-pizzas.svg'), cover: I.margheritaPizza },
  { name: 'Chinese Menu', icon: asset('images/icons/chinese.svg'), cover: I.vegChowmein },
  { name: 'Combos & Thalis', icon: asset('images/icons/combos-thalis.svg'), cover: I.deluxThali },
  { name: 'Indian Aroma', icon: asset('images/icons/indian-aroma.svg'), cover: I.paneerButterMasala },
  { name: 'Pulses', icon: asset('images/icons/pulses.svg'), cover: I.dalMakhani },
  { name: 'Veg Main Course', icon: asset('images/icons/veg-mains.svg'), cover: I.malaiKofta },
  { name: 'Rice & Biryani', icon: asset('images/icons/rice-biryani.svg'), cover: I.vegBiryani },
  { name: 'Tawa & Tandoor Breads', icon: asset('images/icons/breads.svg'), cover: I.butterNaan },
  { name: 'Desserts & Ice Cream', icon: asset('images/icons/desserts.svg'), cover: I.gulabJamun },
];

// [name, categoryIndex, priceOrHalf, fullPriceOrNull, image, description, badge?, mrp?]
const RAW_MENU = [
  // 0: Beverages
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

  // 1: Soups
  ['Tomato Soup', 1, 125, null, I.tomatoSoup, 'Velvety roasted tomato soup finished with fresh cream and croutons.'],
  ['Veg. Soup', 1, 125, null, I.sweetCornSoup, 'Light and nourishing clear garden vegetable soup.'],
  ['Hot & Sour Soup', 1, 125, null, I.hotAndSourSoup, 'Tangy & peppery Indo-Chinese broth loaded with veggies.'],
  ['Sweet Corn Soup', 1, 125, null, I.sweetCornSoup, 'Comforting golden creamy sweet corn & vegetable soup.'],
  ['Peking Soup', 1, 125, null, I.hotAndSourSoup, 'Savory spiced Peking-style vegetable soup.'],
  ['Manchow Soup', 1, 125, null, I.manchowSoup, 'Garlic-soy vegetable soup topped with crispy fried noodles.', 'FAVOURITE'],
  ['Mushroom Soup', 1, 125, null, I.hotAndSourSoup, 'Earthy rich mushroom soup simmered with herbs.'],
  ['Tomato Shorba', 1, 125, null, I.tomatoSoup, 'Indian spiced roasted tomato shorba with coriander.'],
  ['Seb Dahi ka Shorba', 1, 125, null, I.tomatoSoup, 'Traditional creamy yogurt & apple spiced Indian shorba.'],

  // 2: Snacks
  ['Paneer Pakoda (8 pc.)', 2, 150, null, I.paneerPakoda, 'Crispy gram-flour battered cottage cheese fritters with green chutney.', 'BESTSELLER'],
  ['Spring Roll (8 pc.)', 2, 150, null, I.springRoll, 'Golden crunchy vegetable spring rolls served with chilli-garlic dip.'],
  ['Aloo Pakoda (8 pc.)', 2, 100, null, I.paneerPakoda, 'Crisp spiced potato slices dipped in golden besan batter.'],
  ['Pyaz Pakoda (8 pc.)', 2, 125, null, I.paneerPakoda, 'Crunchy onion fritters tempered with ajwain & green chillies.'],
  ['Mix Veg. Pakoda (8 pc.)', 2, 150, null, I.paneerPakoda, 'Assorted seasonal vegetable fritters served hot with mint dip.'],
  ['Veg. Cutlet (8 pc.)', 2, 120, null, I.springRoll, 'Crispy breadcrumb-coated mashed vegetable & herb patties.'],
  ['French Fries', 2, 100, null, I.frenchFries, 'Crisp golden salted potato fries served with ketchup.'],
  ['Fried Corn', 2, 200, null, I.paneer65, 'Crispy wok-tossed sweet corn kernels with peppers & chaat masala.'],
  ['Paneer 65', 2, 280, null, I.paneer65, 'Fiery South-Indian style crispy paneer tossed with curry leaves.', 'SPICY'],

  // 3: Small Bites
  ['Pav Bhaji', 3, 120, null, I.pavBhaji, 'Buttery spiced mashed vegetable bhaji served with 2 toasted pav buns.', 'POPULAR'],
  ['Chhola Bhatura', 3, 120, null, I.chholaBhatura, 'Fluffy golden bhaturas paired with tangy spiced Punjabi chhole.', 'BESTSELLER'],
  ['Veg Maggi', 3, 80, null, I.vegMaggi, 'Hot masala Maggi noodles cooked with fresh green peas & veggies.'],
  ['Paneer Maggi', 3, 100, null, I.vegMaggi, 'Classic masala Maggi loaded with soft spiced paneer cubes.'],
  ['Masala Dosa', 3, 120, null, I.masalaDosa, 'Crispy golden dosa stuffed with spiced potato masala, sambar & chutney.', 'CLASSIC'],
  ['Plain Dosa', 3, 100, null, I.masalaDosa, 'Crisp golden rice-lentil crepe served with sambar & coconut chutney.'],
  ['Paneer Dosa', 3, 150, null, I.masalaDosa, 'Crispy dosa filled with spiced grated paneer & onion masala.'],

  // 4: Burgers, Sandwiches & Pizzas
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

  // 5: Chinese Menu - Half / Full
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

  // 6: Combos & Thalis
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

  // 7: Indian Aroma - Half / Full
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

  // 8: Pulses - Half / Full
  ['Dal Fry', 8, 130, 230, I.dalFry, 'Comforting yellow lentils tempered with onion, tomato & cumin.'],
  ['Dal Tadka', 8, 120, 220, I.dalTadka, 'Golden arhar dal topped with sizzling ghee, garlic & red chilli tadka.', 'CLASSIC'],
  ['Dal Handi', 8, 150, 280, I.dalMakhani, 'Slow-simmered lentils finished in handi with rich aromatic spices.'],
  ['Dal Makhani', 8, 150, 280, I.dalMakhani, 'Overnight slow-cooked black urad lentils finished with butter & cream.', 'BESTSELLER'],
  ['Chola Masala', 8, 120, 220, I.cholaMasala, 'Tangy spiced Punjabi chickpeas simmered with ginger & amchoor.'],
  ['Rajma Rasila', 8, 130, 240, I.rajmaRasila, 'Slow-cooked red kidney beans in thick spiced tomato-ginger gravy.'],

  // 9: Veg Main Course - Half / Full
  ['Veg. Kofta', 9, 120, 220, I.malaiKofta, 'Crispy vegetable dumplings simmered in spiced onion-tomato curry.'],
  ['Malai Kofta', 9, 130, 250, I.malaiKofta, 'Melt-in-mouth paneer-khoya dumplings in velvety rich cashew gravy.', 'POPULAR'],
  ['Mix Veg.', 9, 150, 280, I.mixVeg, 'Seasonal garden vegetables tossed in homestyle Indian masala.'],
  ['Aloo Gobhi', 9, 80, 150, I.mixVeg, 'Dry-roasted cauliflower florets & potatoes with turmeric & ginger.'],
  ['Aloo Jeera', 9, 80, 150, I.dumAloo, 'Baby potatoes tossed in aromatic roasted cumin, amchoor & coriander.'],
  ['Aloo Parwal', 9, 100, 180, I.mixVeg, 'North Indian homestyle pointed gourd & potato masala.'],
  ['Dum Aloo', 9, 100, 120, I.dumAloo, 'Slow-cooked spiced baby potatoes in rich aromatic gravy.'],
  ['Kashmiri Dum Aloo', 9, 120, 220, I.dumAloo, 'Baby potatoes simmered in rich Kashmiri fennel & yogurt gravy.'],
  ['Banarsi Dum Aloo', 9, 120, 220, I.dumAloo, 'Stuffed & spiced Banarasi-style baby potatoes in tangy tomato gravy.'],

  // 10: Rice & Biryani - Half / Full
  ['Plain Rice', 10, 70, 125, I.plainRice, 'Fluffy steamed long-grain basmati rice.'],
  ['Jeera Rice', 10, 80, 150, I.jeeraRice, 'Fragrant basmati rice tempered with roasted cumin & ghee.', 'POPULAR'],
  ['Veg Pulao', 10, 100, 180, I.vegBiryani, 'Aromatic basmati rice cooked with garden vegetables & mild spices.'],
  ['Veg Biryani', 10, 120, 220, I.vegBiryani, 'Fragrant saffron-infused vegetable dum biryani with mint & spices.', 'BESTSELLER'],
  ['Matar Biryani', 10, 120, 220, I.vegBiryani, 'Aromatic basmati biryani layered with green peas & whole spices.'],

  // 11: Tawa & Tandoor Breads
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

  // 12: Desserts & Ice Cream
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

const TASTING_COURSES = [
  'Paneer Pakoda & Mint Dip',
  'Hot & Sour Vegetable Soup',
  'Paneer Butter Masala',
  'Dal Makhani & Butter Naan',
  'Veg Dum Biryani & Raita',
  'Shahi Tukda & Cold Coffee',
];

const rupee = v => '₹' + v.toLocaleString('en-IN');
const BOOK_EMBLEM = `<svg class="cov-emblem" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 28c0-8 6-14 14-14s14 6 14 14H18z" fill="#fbd11f"/><circle cx="32" cy="11" r="3" fill="#fbd11f"/><path d="M12 31h40c0 12-9 20-20 20S12 43 12 31z" fill="#fbd11f"/><path d="M22 39c6 4 14 4 20 0" fill="none" stroke="#8b1834" stroke-width="3" stroke-linecap="round"/></svg>`;
