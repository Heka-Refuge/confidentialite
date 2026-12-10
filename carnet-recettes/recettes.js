/* Carnet de recettes — données.
   Format : ing = [quantité, unité, ingrédient] ; quantité null = « selon le goût » ;
   une simple chaîne dans ing = sous-titre. Noms comptables au pluriel (l'app accorde au singulier).
   diff : 1 facile, 2 moyen, 3 difficile. Temps en minutes. h = teinte de l'illustration. */
window.RECETTES = [
/* ───────── Entrées ───────── */
{id:"veloute-potiron",nom:"Velouté de potiron",pays:"France",zone:"Europe",cat:"Entrée",diff:1,prep:15,cuis:30,repos:0,pers:4,tags:["vegetarien"],ill:"bol",h:28,
desc:"Une soupe douce et veloutée, parfaite pour les soirs d'automne.",
ing:[[1,"kg","potiron (ou butternut)"],[1,"","pommes de terre"],[1,"","oignons"],[1,"l","bouillon de légumes"],[10,"cl","crème liquide"],[20,"g","beurre"],[null,"","sel, poivre, muscade"]],
et:["Éplucher le potiron et la pomme de terre, les couper en cubes. Émincer l'oignon.","Faire fondre l'oignon dans le beurre 3 min sans coloration.","Ajouter les légumes, couvrir de bouillon et cuire 25 min à frémissement.","Mixer finement, ajouter la crème, assaisonner et relever d'une pointe de muscade."],
astuce:"Quelques graines de courge grillées à sec apportent du croquant."},

{id:"soupe-oignon",nom:"Soupe à l'oignon gratinée",pays:"France",zone:"Europe",cat:"Entrée",diff:2,prep:15,cuis:60,repos:0,pers:4,tags:[],ill:"bol",h:38,
desc:"Le grand classique des bistrots parisiens, avec ses oignons longuement caramélisés.",
ing:[[1,"kg","oignons"],[40,"g","beurre"],[1,"c. à s.","farine"],[15,"cl","vin blanc sec"],[1.2,"l","bouillon de bœuf"],[8,"tranches","de pain de campagne"],[150,"g","gruyère ou comté râpé"],[null,"","sel, poivre"]],
et:["Émincer finement les oignons.","Les faire fondre dans le beurre 30 à 40 min à feu doux-moyen, en remuant, jusqu'à ce qu'ils soient bien dorés.","Saupoudrer de farine, remuer 1 min puis déglacer au vin blanc.","Ajouter le bouillon, cuire 20 min et assaisonner.","Toaster le pain. Répartir la soupe dans des bols allant au four, poser le pain et couvrir de fromage.","Gratiner 5 min sous le gril du four."]},

{id:"gaspacho",nom:"Gaspacho andalou",pays:"Espagne",zone:"Europe",cat:"Entrée",diff:1,prep:20,cuis:0,repos:120,pers:4,tags:["vegan"],ill:"verrine",h:6,
desc:"Une soupe froide de légumes crus, fraîche et acidulée.",
ing:[[1,"kg","tomates bien mûres"],[1,"","concombres"],[1,"","poivrons rouges"],[0.5,"","oignons"],[1,"gousses","d'ail"],[50,"g","pain rassis"],[5,"cl","huile d'olive"],[2,"c. à s.","vinaigre de Xérès"],[null,"","sel, piment d'Espelette"]],
et:["Couper grossièrement les tomates, le concombre pelé, le poivron épépiné et l'oignon.","Faire tremper le pain dans un peu d'eau puis l'essorer.","Mixer le tout avec l'ail, l'huile et le vinaigre jusqu'à obtenir une texture très lisse.","Assaisonner, passer au chinois pour plus de finesse.","Réfrigérer au moins 2 h et servir très frais."]},

{id:"salade-grecque",nom:"Salade grecque",pays:"Grèce",zone:"Europe",cat:"Entrée",diff:1,prep:15,cuis:0,repos:0,pers:4,tags:["vegetarien"],ill:"salade",h:110,
desc:"Horiatiki : tomates, concombre, olives et un bloc de feta.",
ing:[[4,"","tomates"],[1,"","concombres"],[1,"","oignons rouges"],[1,"","poivrons verts"],[200,"g","feta"],[80,"g","olives de Kalamata"],[4,"c. à s.","huile d'olive"],[1,"c. à s.","vinaigre de vin rouge"],[1,"c. à c.","origan séché"],[null,"","sel"]],
et:["Couper les tomates en quartiers, le concombre en demi-rondelles, l'oignon en fines lamelles et le poivron en anneaux.","Disposer dans un plat avec les olives.","Poser la feta en un seul bloc sur le dessus.","Arroser d'huile et de vinaigre, parsemer d'origan et saler légèrement (la feta est salée)."]},

{id:"houmous",nom:"Houmous",pays:"Liban",zone:"Afrique & Moyen-Orient",cat:"Entrée",diff:1,prep:10,cuis:0,repos:0,pers:4,tags:["vegan"],ill:"assiette",h:42,
desc:"Une crème onctueuse de pois chiches et de tahini.",
ing:[[400,"g","pois chiches cuits (égouttés)"],[60,"g","tahini (crème de sésame)"],[1,"","citrons (jus)"],[1,"gousses","d'ail"],[4,"c. à s.","eau glacée"],[2,"c. à s.","huile d'olive"],[1,"c. à c.","cumin"],[null,"","sel, paprika"]],
et:["Rincer les pois chiches. Pour un houmous très lisse, retirer leur peau.","Mixer le tahini et le jus de citron 1 min, puis ajouter l'ail, le cumin et le sel.","Ajouter les pois chiches et mixer en versant l'eau glacée jusqu'à une texture crémeuse (2 à 3 min).","Servir creusé d'un sillon, avec un filet d'huile et du paprika."]},

{id:"taboule",nom:"Taboulé libanais",pays:"Liban",zone:"Afrique & Moyen-Orient",cat:"Entrée",diff:1,prep:25,cuis:0,repos:30,pers:4,tags:["vegan"],ill:"salade",h:95,
desc:"Le vrai taboulé : surtout du persil, un peu de boulgour.",
ing:[[3,"bottes","de persil plat"],[1,"bottes","de menthe"],[40,"g","boulgour fin"],[4,"","tomates"],[2,"","oignons nouveaux"],[2,"","citrons (jus)"],[6,"c. à s.","huile d'olive"],[null,"","sel, poivre"]],
et:["Rincer le boulgour et le laisser gonfler 15 min dans le jus de citron.","Laver et bien sécher le persil et la menthe, puis ciseler finement les feuilles.","Couper les tomates en petits dés et émincer les oignons.","Mélanger le tout avec l'huile, saler et poivrer.","Laisser reposer 30 min au frais avant de servir."]},

{id:"guacamole",nom:"Guacamole",pays:"Mexique",zone:"Amériques",cat:"Entrée",diff:1,prep:10,cuis:0,repos:0,pers:4,tags:["vegan"],ill:"avocat",h:88,
desc:"Avocat écrasé, citron vert et coriandre, prêt en dix minutes.",
ing:[[3,"","avocats mûrs"],[1,"","citrons verts (jus)"],[0.5,"","oignons rouges"],[1,"","tomates"],[1,"","piments jalapeños (facultatif)"],[0.5,"bottes","de coriandre"],[null,"","sel"]],
et:["Écraser la chair des avocats à la fourchette avec le jus de citron vert.","Ciseler finement l'oignon, le piment épépiné et la coriandre ; couper la tomate en petits dés.","Mélanger le tout et saler.","Servir aussitôt avec des chips de maïs."],
astuce:"S'il doit attendre, couvrir d'un film posé au contact pour éviter qu'il noircisse."},

{id:"rouleaux-printemps",nom:"Rouleaux de printemps",pays:"Vietnam",zone:"Asie",cat:"Entrée",diff:2,prep:40,cuis:5,repos:0,pers:4,tags:[],ill:"dumpling",h:150,
desc:"Gỏi cuốn : crevettes, herbes et vermicelles roulés dans une galette de riz.",
ing:[[12,"","galettes de riz"],[12,"","crevettes cuites"],[100,"g","vermicelles de riz"],[1,"","carottes"],[0.25,"","laitues"],[0.5,"bottes","de menthe"],[0.5,"bottes","de coriandre"],[50,"g","pousses de soja"],"Sauce",[4,"c. à s.","sauce hoisin"],[1,"c. à s.","beurre de cacahuète"],[2,"c. à s.","eau chaude"]],
et:["Cuire les vermicelles selon le paquet, rincer à l'eau froide et égoutter.","Couper les crevettes en deux dans l'épaisseur, râper la carotte, effeuiller les herbes et tailler la laitue en lanières.","Tremper une galette 5 secondes dans l'eau tiède et la poser sur un torchon humide.","Disposer les crevettes (côté rose en bas), la laitue, les vermicelles, la carotte, les herbes et le soja. Replier les côtés et rouler bien serré.","Pour la sauce, mélanger hoisin, beurre de cacahuète et eau chaude."]},

{id:"soupe-miso",nom:"Soupe miso",pays:"Japon",zone:"Asie",cat:"Entrée",diff:1,prep:10,cuis:10,repos:30,pers:4,tags:["vegan"],ill:"bol",h:24,
desc:"Un bouillon dashi au kombu, du tofu soyeux et des algues.",
ing:[[1,"l","eau"],[10,"g","algue kombu"],[3,"c. à s.","miso blanc"],[150,"g","tofu soyeux"],[2,"g","algue wakame séchée"],[2,"","oignons nouveaux"]],
et:["Faire tremper le kombu 30 min dans l'eau froide.","Chauffer doucement et retirer le kombu juste avant l'ébullition : c'est le dashi.","Réhydrater le wakame 5 min dans de l'eau, puis l'égoutter.","Ajouter le tofu en dés et le wakame dans le dashi chaud.","Hors du feu, délayer le miso dans une louche de bouillon et l'incorporer. Ne plus faire bouillir.","Parsemer d'oignon nouveau émincé."]},

{id:"falafels",nom:"Falafels",pays:"Proche-Orient",zone:"Afrique & Moyen-Orient",cat:"Entrée",diff:2,prep:25,cuis:15,repos:720,pers:4,tags:["vegan"],ill:"boulettes",h:62,
desc:"Des boulettes croustillantes de pois chiches aux herbes et au cumin.",
ing:[[250,"g","pois chiches secs"],[1,"","oignons"],[3,"gousses","d'ail"],[0.5,"bottes","de persil"],[0.5,"bottes","de coriandre"],[1,"c. à c.","cumin"],[1,"c. à c.","coriandre moulue"],[1,"c. à c.","sel"],[0.5,"c. à c.","bicarbonate"],[1,"l","huile pour friture"]],
et:["Faire tremper les pois chiches 12 h dans beaucoup d'eau froide, puis les égoutter et les sécher.","Les mixer avec l'oignon, l'ail, les herbes, les épices et le sel en une semoule fine (pas en purée).","Laisser reposer 30 min au frais, puis ajouter le bicarbonate.","Former des boulettes légèrement aplaties.","Frire à 175 °C 3 à 4 min jusqu'à ce qu'elles soient bien dorées, puis égoutter sur du papier absorbant."],
astuce:"Les pois chiches secs sont indispensables : en boîte, les falafels se délitent à la cuisson."},

/* ───────── Plats ───────── */
{id:"bourguignon",nom:"Bœuf bourguignon",pays:"France",zone:"Europe",cat:"Plat",diff:2,prep:30,cuis:180,repos:0,pers:6,tags:[],ill:"cocotte",h:350,
desc:"Bœuf mijoté au vin rouge, lardons, champignons et petits oignons.",
ing:[[1.5,"kg","bœuf à braiser (paleron, joue)"],[75,"cl","vin rouge de Bourgogne"],[200,"g","lardons"],[250,"g","champignons de Paris"],[12,"","petits oignons grelots"],[2,"","carottes"],[1,"","oignons"],[2,"gousses","d'ail"],[2,"c. à s.","farine"],[1,"","bouquets garnis"],[30,"g","beurre"],[2,"c. à s.","huile"],[null,"","sel, poivre"]],
et:["Couper la viande en gros cubes de 5 cm et bien la sécher.","La saisir en plusieurs fois dans l'huile et la moitié du beurre, dans une cocotte. Réserver.","Faire revenir les lardons, l'oignon émincé et les carottes en rondelles.","Remettre la viande, saupoudrer de farine et remuer 2 min.","Mouiller avec le vin, ajouter l'ail et le bouquet garni, compléter d'eau à hauteur. Couvrir et mijoter 3 h à feu très doux.","30 min avant la fin, ajouter les champignons et les petits oignons dorés au reste du beurre. Rectifier l'assaisonnement."],
astuce:"Encore meilleur réchauffé le lendemain."},

{id:"quiche-lorraine",nom:"Quiche lorraine",pays:"France",zone:"Europe",cat:"Plat",diff:2,prep:20,cuis:45,repos:30,pers:6,tags:[],ill:"tarte",h:45,
desc:"Pâte brisée maison, lardons fumés et un appareil œufs-crème.",
ing:["Pâte brisée",[200,"g","farine"],[100,"g","beurre froid"],[1,"pincées","de sel"],[5,"cl","eau froide"],"Garniture",[200,"g","lardons fumés"],[3,"","œufs"],[20,"cl","crème fraîche épaisse"],[20,"cl","lait"],[null,"","sel, poivre, muscade"]],
et:["Sabler la farine, le sel et le beurre en dés du bout des doigts, ajouter l'eau et former une boule sans trop travailler. 30 min au frais.","Préchauffer le four à 180 °C. Étaler la pâte dans un moule de 26 cm, la piquer et la précuire 10 min.","Faire dorer les lardons à sec et les égoutter.","Battre les œufs avec la crème, le lait, le poivre et la muscade (peu de sel).","Répartir les lardons sur le fond, verser l'appareil et cuire 30 à 35 min, jusqu'à ce que la quiche soit dorée et prise."]},

{id:"ratatouille",nom:"Ratatouille",pays:"France",zone:"Europe",cat:"Plat",diff:1,prep:25,cuis:60,repos:0,pers:6,tags:["vegan"],ill:"cocotte",h:8,
desc:"Les légumes du soleil, revenus séparément puis mijotés ensemble.",
ing:[[2,"","aubergines"],[3,"","courgettes"],[2,"","poivrons (rouge et jaune)"],[6,"","tomates"],[2,"","oignons"],[4,"gousses","d'ail"],[6,"c. à s.","huile d'olive"],[2,"branches","de thym"],[null,"","sel, poivre"]],
et:["Couper tous les légumes en cubes de 2 cm.","Faire revenir séparément les aubergines, les courgettes et les poivrons dans l'huile jusqu'à ce qu'ils soient légèrement dorés.","Faire fondre les oignons, ajouter l'ail et les tomates et cuire 10 min.","Réunir tous les légumes avec le thym, saler et poivrer.","Mijoter 40 min à couvert et à feu doux."],
astuce:"Cuire chaque légume à part lui permet de garder son goût."},

{id:"blanquette",nom:"Blanquette de veau",pays:"France",zone:"Europe",cat:"Plat",diff:2,prep:30,cuis:120,repos:0,pers:6,tags:[],ill:"cocotte",h:40,
desc:"Le veau poché, nappé d'une sauce blanche onctueuse au citron.",
ing:[[1.5,"kg","veau (épaule, tendron)"],[2,"","carottes"],[1,"","oignons piqués de 2 clous de girofle"],[1,"","poireaux (blanc)"],[1,"","bouquets garnis"],[250,"g","champignons de Paris"],"Sauce",[50,"g","beurre"],[50,"g","farine"],[20,"cl","crème fraîche"],[2,"","jaunes d'œufs"],[1,"","citrons (jus)"],[null,"","sel, poivre"]],
et:["Mettre la viande en morceaux dans une cocotte, couvrir d'eau froide, porter à ébullition et écumer.","Ajouter les carottes, l'oignon, le poireau, le bouquet garni et du sel. Cuire 1 h 30 à petits frémissements.","Cuire les champignons à part avec un peu de bouillon.","Filtrer 1 l de bouillon. Faire fondre le beurre, ajouter la farine, cuire 2 min puis verser le bouillon en fouettant ; laisser épaissir 10 min.","Hors du feu, ajouter la crème mélangée aux jaunes et au jus de citron. Ne plus faire bouillir.","Napper la viande, les légumes et les champignons de sauce. Servir avec du riz."]},

{id:"gratin-dauphinois",nom:"Gratin dauphinois",pays:"France",zone:"Europe",cat:"Accompagnement",diff:1,prep:20,cuis:75,repos:0,pers:6,tags:["vegetarien"],ill:"gratin",h:36,
desc:"Pommes de terre fondantes cuites dans le lait et la crème, sans fromage.",
ing:[[1.5,"kg","pommes de terre à chair ferme"],[50,"cl","lait entier"],[30,"cl","crème liquide entière"],[2,"gousses","d'ail"],[20,"g","beurre"],[null,"","sel, poivre, muscade"]],
et:["Préchauffer le four à 160 °C.","Éplucher les pommes de terre et les trancher à 3 mm, sans les laver (leur amidon lie la sauce).","Porter le lait, la crème, l'ail écrasé, le sel, le poivre et la muscade à frémissement, et y cuire les pommes de terre 10 min en remuant.","Verser dans un plat frotté à l'ail et beurré.","Cuire 1 h, jusqu'à ce que le dessus soit doré et que la lame d'un couteau s'enfonce sans résistance."]},

{id:"croque-monsieur",nom:"Croque-monsieur",pays:"France",zone:"Europe",cat:"Plat",diff:1,prep:10,cuis:10,repos:0,pers:2,tags:[],ill:"toast",h:40,
desc:"Pain de mie, jambon, béchamel et emmental gratiné.",
ing:[[4,"tranches","de pain de mie"],[2,"tranches","de jambon blanc"],[80,"g","emmental râpé"],[20,"g","beurre"],"Béchamel express",[10,"g","beurre"],[10,"g","farine"],[10,"cl","lait"],[null,"","muscade"]],
et:["Béchamel : faire fondre le beurre, ajouter la farine puis le lait en fouettant jusqu'à épaississement. Muscade.","Beurrer le pain sur la face extérieure.","Monter : pain, béchamel, jambon, emmental, pain.","Napper le dessus de béchamel et de fromage.","Passer 8 à 10 min sous le gril du four à 200 °C, jusqu'à ce que ce soit gratiné."]},

{id:"carbonara",nom:"Spaghetti alla carbonara",pays:"Italie",zone:"Europe",cat:"Plat",diff:2,prep:10,cuis:15,repos:0,pers:4,tags:[],ill:"nouilles",h:45,
desc:"La vraie recette romaine : guanciale, œufs, pecorino et poivre, sans crème.",
ing:[[400,"g","spaghetti"],[150,"g","guanciale (ou pancetta)"],[4,"","jaunes d'œufs"],[1,"","œufs entiers"],[80,"g","pecorino romano râpé"],[null,"","poivre noir"]],
et:["Cuire les pâtes al dente dans une grande eau bouillante salée.","Couper le guanciale en lardons et le dorer à sec à feu moyen.","Fouetter les jaunes, l'œuf entier, le pecorino et beaucoup de poivre.","Égoutter les pâtes en gardant une tasse d'eau de cuisson, puis les mélanger hors du feu au guanciale.","Ajouter le mélange aux œufs en remuant vivement, avec un peu d'eau de cuisson, pour obtenir une sauce crémeuse sans œufs brouillés. Servir aussitôt."]},

{id:"risotto",nom:"Risotto aux champignons",pays:"Italie",zone:"Europe",cat:"Plat",diff:2,prep:10,cuis:25,repos:0,pers:4,tags:["vegetarien"],ill:"riz",h:34,
desc:"Un riz crémeux, nacré puis nourri de bouillon louche après louche.",
ing:[[320,"g","riz arborio ou carnaroli"],[300,"g","champignons (de Paris, cèpes…)"],[1,"","échalotes"],[10,"cl","vin blanc sec"],[1,"l","bouillon de légumes chaud"],[60,"g","parmesan râpé"],[40,"g","beurre froid"],[2,"c. à s.","huile d'olive"],[null,"","sel, poivre"]],
et:["Poêler les champignons émincés dans un peu d'huile et réserver.","Faire suer l'échalote ciselée dans le reste d'huile, ajouter le riz et le nacrer 2 min.","Déglacer au vin blanc.","Ajouter le bouillon chaud louche par louche, en remuant et en attendant qu'il soit absorbé, pendant environ 18 min.","Ajouter les champignons. Hors du feu, incorporer le beurre froid et le parmesan, couvrir 2 min et servir."]},

{id:"lasagnes",nom:"Lasagnes à la bolognaise",pays:"Italie",zone:"Europe",cat:"Plat",diff:3,prep:45,cuis:130,repos:10,pers:6,tags:[],ill:"gratin",h:12,
desc:"Une bolognaise mijotée longuement, de la béchamel et du parmesan.",
ing:["Bolognaise",[500,"g","bœuf haché"],[1,"","oignons"],[1,"","carottes"],[1,"branches","de céleri"],[800,"g","tomates concassées"],[2,"c. à s.","concentré de tomate"],[10,"cl","vin rouge"],[2,"c. à s.","huile d'olive"],"Béchamel",[50,"g","beurre"],[50,"g","farine"],[75,"cl","lait"],[null,"","muscade"],"Montage",[12,"feuilles","de lasagne"],[100,"g","parmesan râpé"],[null,"","sel, poivre"]],
et:["Hacher finement l'oignon, la carotte et le céleri, les faire revenir 10 min dans l'huile.","Ajouter la viande, la dorer puis déglacer au vin.","Ajouter les tomates et le concentré, et mijoter 1 h 30 à feu doux.","Béchamel : faire fondre le beurre, ajouter la farine puis le lait en fouettant ; assaisonner de sel et de muscade.","Préchauffer le four à 180 °C. Dans un plat, alterner béchamel, pâtes, bolognaise, béchamel et parmesan ; finir par de la béchamel et du parmesan.","Cuire 40 min et laisser reposer 10 min avant de couper."]},

{id:"pizza-margherita",nom:"Pizza margherita",pays:"Italie",zone:"Europe",cat:"Plat",diff:2,prep:20,cuis:10,repos:120,pers:2,tags:["vegetarien"],ill:"pizza",h:4,
desc:"Pâte maison, tomate, mozzarella et basilic : la reine de Naples.",
ing:["Pâte (2 pizzas)",[300,"g","farine T45 ou type 00"],[18,"cl","eau tiède"],[5,"g","levure boulangère sèche"],[6,"g","sel"],[1,"c. à s.","huile d'olive"],"Garniture",[200,"g","tomates concassées"],[250,"g","mozzarella"],[null,"","basilic frais, huile d'olive, sel"]],
et:["Délayer la levure dans l'eau tiède.","Mélanger la farine et le sel, ajouter l'eau et l'huile, et pétrir 10 min jusqu'à obtenir une pâte lisse.","Couvrir et laisser lever 2 h : la pâte doit doubler de volume.","Préchauffer le four au maximum (250 à 280 °C) avec la plaque à l'intérieur.","Diviser la pâte en deux et étaler chaque pâton à la main en un disque fin.","Napper de tomate salée, ajouter la mozzarella égouttée en morceaux et cuire 8 à 10 min sur la plaque brûlante. Finir avec le basilic et un filet d'huile."]},

{id:"paella",nom:"Paella mixte",pays:"Espagne",zone:"Europe",cat:"Plat",diff:3,prep:30,cuis:45,repos:5,pers:6,tags:[],ill:"poele",h:44,
desc:"Riz au safran, poulet et fruits de mer, avec son fond croustillant.",
ing:[[400,"g","riz rond (bomba)"],[6,"","hauts de cuisse de poulet"],[300,"g","calamars"],[12,"","moules"],[12,"","gambas"],[1,"","poivrons rouges"],[200,"g","haricots verts plats"],[3,"","tomates râpées"],[3,"gousses","d'ail"],[1,"doses","de safran"],[1,"c. à c.","paprika fumé"],[1.2,"l","bouillon de volaille"],[6,"c. à s.","huile d'olive"],[null,"","sel, citron"]],
et:["Dans une grande poêle à paella, dorer le poulet salé dans l'huile 10 min.","Ajouter les calamars, le poivron et les haricots, et faire revenir 5 min.","Ajouter l'ail, les tomates râpées et le paprika, et cuire 5 min.","Verser le bouillon chaud et le safran, porter à ébullition et goûter le sel.","Répartir le riz en pluie de façon uniforme, puis ne plus remuer. Cuire 10 min à feu vif, puis 8 min à feu doux en disposant gambas et moules sur le dessus.","Laisser 2 min à feu vif pour former le socarrat (fond croustillant), puis couvrir d'un torchon 5 min avant de servir avec du citron."]},

{id:"tortilla",nom:"Tortilla de patatas",pays:"Espagne",zone:"Europe",cat:"Plat",diff:2,prep:15,cuis:30,repos:5,pers:4,tags:["vegetarien"],ill:"poele",h:48,
desc:"L'omelette épaisse aux pommes de terre confites, au cœur moelleux.",
ing:[[600,"g","pommes de terre"],[1,"","oignons"],[6,"","œufs"],[25,"cl","huile d'olive"],[null,"","sel"]],
et:["Éplucher les pommes de terre et les trancher finement. Émincer l'oignon.","Les confire dans l'huile chaude à feu moyen 20 min, sans les dorer, puis égoutter en gardant l'huile.","Battre les œufs avec du sel, y ajouter les pommes de terre encore chaudes et laisser reposer 5 min.","Chauffer 2 c. à s. d'huile dans une poêle de 24 cm, verser le mélange et cuire 4 min à feu moyen.","Retourner à l'aide d'une assiette et cuire encore 2 à 3 min (le cœur reste moelleux)."]},

{id:"moussaka",nom:"Moussaka",pays:"Grèce",zone:"Europe",cat:"Plat",diff:3,prep:45,cuis:90,repos:20,pers:6,tags:[],ill:"gratin",h:330,
desc:"Aubergines rôties, agneau à la cannelle et béchamel gratinée.",
ing:[[3,"","aubergines"],[600,"g","agneau haché (ou bœuf)"],[1,"","oignons"],[2,"gousses","d'ail"],[400,"g","tomates concassées"],[1,"c. à c.","cannelle"],[10,"cl","vin rouge"],[6,"c. à s.","huile d'olive"],"Béchamel",[50,"g","beurre"],[50,"g","farine"],[60,"cl","lait"],[1,"","œufs"],[60,"g","kefalotyri ou parmesan râpé"],[null,"","sel, poivre, muscade"]],
et:["Trancher les aubergines en rondelles de 1 cm, les saler, les huiler et les rôtir 20 min au four à 220 °C.","Faire revenir l'oignon et l'ail, ajouter la viande et la dorer. Déglacer au vin, ajouter les tomates et la cannelle, puis mijoter 20 min.","Béchamel : faire fondre le beurre, ajouter la farine, puis le lait en fouettant. Hors du feu, ajouter l'œuf, la moitié du fromage et la muscade.","Monter dans un plat : aubergines, viande, aubergines, béchamel, puis le reste du fromage.","Cuire 45 min à 180 °C et laisser reposer 20 min avant de couper."]},

{id:"tajine-poulet",nom:"Tajine de poulet au citron confit",pays:"Maroc",zone:"Afrique & Moyen-Orient",cat:"Plat",diff:2,prep:20,cuis:75,repos:60,pers:4,tags:[],ill:"tajine",h:38,
desc:"Poulet fondant aux épices, citrons confits et olives vertes.",
ing:[[1,"","poulets fermiers découpés (1,5 kg)"],[2,"","oignons"],[2,"","citrons confits"],[150,"g","olives vertes"],[3,"gousses","d'ail"],[1,"c. à c.","gingembre moulu"],[1,"c. à c.","curcuma"],[1,"doses","de safran"],[0.5,"bottes","de coriandre"],[0.5,"bottes","de persil"],[4,"c. à s.","huile d'olive"],[null,"","sel, poivre"]],
et:["Mélanger l'huile, l'ail écrasé, les épices et les herbes hachées. En enrober le poulet et laisser mariner 1 h si possible.","Faire revenir les oignons émincés dans le tajine (ou une cocotte).","Ajouter le poulet, la marinade et 25 cl d'eau.","Couvrir et mijoter 1 h à feu doux en retournant les morceaux.","Ajouter les citrons confits en quartiers et les olives, et cuire encore 15 min. Faire réduire la sauce si besoin."]},

{id:"chakchouka",nom:"Chakchouka",pays:"Tunisie",zone:"Afrique & Moyen-Orient",cat:"Plat",diff:1,prep:10,cuis:25,repos:0,pers:4,tags:["vegetarien"],ill:"poele",h:10,
desc:"Des œufs pochés dans une sauce tomate aux poivrons et aux épices.",
ing:[[2,"","poivrons (rouge, vert)"],[1,"","oignons"],[3,"gousses","d'ail"],[800,"g","tomates concassées"],[1,"c. à c.","cumin"],[1,"c. à c.","paprika"],[1,"c. à c.","harissa"],[4,"","œufs"],[3,"c. à s.","huile d'olive"],[null,"","sel, coriandre fraîche"]],
et:["Faire revenir l'oignon et les poivrons en lanières dans l'huile pendant 8 min.","Ajouter l'ail, les épices et la harissa, et remuer 1 min.","Verser les tomates, saler et mijoter 10 min.","Creuser 4 puits, y casser les œufs, couvrir et cuire 5 à 7 min (blancs pris, jaunes coulants).","Parsemer de coriandre et servir avec du pain."]},

{id:"tikka-masala",nom:"Poulet tikka masala",pays:"Inde",zone:"Asie",cat:"Plat",diff:2,prep:25,cuis:40,repos:120,pers:4,tags:[],ill:"cocotte",h:22,
desc:"Poulet mariné au yaourt et grillé, dans une sauce tomate épicée à la crème.",
ing:["Marinade",[700,"g","blancs de poulet"],[150,"g","yaourt nature"],[2,"c. à c.","garam masala"],[1,"c. à c.","curcuma"],[1,"","citrons (jus)"],"Sauce",[1,"","oignons"],[3,"gousses","d'ail"],[20,"g","gingembre frais"],[400,"g","tomates concassées"],[20,"cl","crème liquide"],[2,"c. à c.","garam masala"],[1,"c. à c.","paprika"],[0.5,"c. à c.","piment en poudre"],[30,"g","beurre ou ghee"],[null,"","sel, coriandre fraîche"]],
et:["Couper le poulet en morceaux et le faire mariner 2 h avec le yaourt, les épices et le citron.","Griller les morceaux dans une poêle très chaude (ou 12 min au four à 240 °C) jusqu'à ce qu'ils soient légèrement noircis.","Dans le beurre, faire fondre l'oignon, ajouter l'ail et le gingembre râpés, puis les épices pendant 1 min.","Ajouter les tomates, cuire 15 min puis mixer.","Ajouter la crème et le poulet, mijoter 10 min. Servir avec de la coriandre, du riz basmati ou des naans."]},

{id:"dal",nom:"Dal de lentilles corail",pays:"Inde",zone:"Asie",cat:"Plat",diff:1,prep:10,cuis:30,repos:0,pers:4,tags:["vegan"],ill:"bol",h:40,
desc:"Des lentilles fondantes au lait de coco et aux épices douces.",
ing:[[250,"g","lentilles corail"],[1,"","oignons"],[2,"gousses","d'ail"],[15,"g","gingembre frais"],[2,"","tomates"],[40,"cl","lait de coco"],[60,"cl","eau"],[1,"c. à c.","curcuma"],[1,"c. à c.","cumin en graines"],[1,"c. à c.","garam masala"],[2,"c. à s.","huile"],[null,"","sel, coriandre, citron vert"]],
et:["Rincer les lentilles jusqu'à ce que l'eau soit claire.","Faire grésiller le cumin 30 s dans l'huile, ajouter l'oignon émincé puis l'ail et le gingembre râpés.","Ajouter le curcuma, le garam masala et les tomates en dés, et cuire 3 min.","Ajouter les lentilles, l'eau et le lait de coco. Cuire 20 min en remuant, jusqu'à une texture crémeuse.","Saler, ajouter un trait de citron vert et de la coriandre."]},

{id:"pad-thai",nom:"Pad thaï aux crevettes",pays:"Thaïlande",zone:"Asie",cat:"Plat",diff:2,prep:20,cuis:10,repos:30,pers:2,tags:[],ill:"nouilles",h:30,
desc:"Nouilles de riz sautées au tamarin, crevettes et cacahuètes.",
ing:[[200,"g","nouilles de riz plates"],[200,"g","crevettes décortiquées (ou tofu ferme)"],[2,"","œufs"],[100,"g","pousses de soja"],[2,"","oignons nouveaux"],[2,"gousses","d'ail"],[40,"g","cacahuètes grillées"],[2,"c. à s.","huile"],[1,"","citrons verts"],"Sauce",[2,"c. à s.","pâte de tamarin"],[2,"c. à s.","sauce de poisson (nuoc-mâm)"],[1.5,"c. à s.","sucre de palme ou cassonade"],[null,"","piment"]],
et:["Faire tremper les nouilles 30 min dans l'eau tiède, puis les égoutter.","Mélanger le tamarin, la sauce de poisson et le sucre.","Dans un wok très chaud avec l'huile, faire sauter l'ail et les crevettes 2 min. Les pousser sur le côté et brouiller les œufs.","Ajouter les nouilles et la sauce, et sauter 2 à 3 min jusqu'à absorption.","Ajouter le soja, les oignons nouveaux et les cacahuètes concassées. Servir avec du citron vert et du piment."]},

{id:"curry-vert",nom:"Curry vert de poulet",pays:"Thaïlande",zone:"Asie",cat:"Plat",diff:1,prep:15,cuis:20,repos:0,pers:4,tags:[],ill:"bol",h:100,
desc:"Un curry parfumé au lait de coco, au combava et au basilic thaï.",
ing:[[600,"g","blancs de poulet"],[40,"cl","lait de coco"],[2,"c. à s.","pâte de curry vert"],[1,"","aubergines"],[150,"g","haricots verts"],[2,"c. à s.","sauce de poisson"],[1,"c. à c.","sucre"],[4,"feuilles","de combava (kaffir)"],[0.5,"bottes","de basilic thaï"],[1,"c. à s.","huile"]],
et:["Chauffer l'huile avec la partie épaisse du lait de coco jusqu'à ce qu'il se sépare, puis y faire revenir la pâte de curry 2 min.","Ajouter le poulet émincé et cuire 3 min.","Verser le reste du lait de coco, 10 cl d'eau, les feuilles de combava et les légumes coupés.","Mijoter 10 min.","Assaisonner avec la sauce de poisson et le sucre, ajouter le basilic. Servir avec du riz jasmin."]},

{id:"pho",nom:"Phở bò",pays:"Vietnam",zone:"Asie",cat:"Plat",diff:3,prep:30,cuis:240,repos:0,pers:4,tags:[],ill:"nouilles",h:18,
desc:"La grande soupe de bœuf vietnamienne, au bouillon épicé longuement mijoté.",
ing:["Bouillon",[1.5,"kg","os de bœuf et plat de côte"],[2,"","oignons"],[60,"g","gingembre"],[3,"étoiles","de badiane"],[1,"bâtons","de cannelle"],[4,"","clous de girofle"],[1,"c. à s.","graines de coriandre"],[4,"c. à s.","sauce de poisson"],[1,"c. à s.","sucre"],[4,"l","eau"],"Bols",[400,"g","nouilles de riz (bánh phở)"],[300,"g","bœuf cru (rumsteck) en tranches très fines"],[150,"g","pousses de soja"],[null,"","basilic thaï, coriandre, citron vert, piment"]],
et:["Blanchir les os 10 min dans l'eau bouillante, jeter l'eau et les rincer.","Noircir les oignons et le gingembre coupés en deux sur la flamme ou sous le gril.","Torréfier à sec la badiane, la cannelle, le girofle et la coriandre.","Mettre os, oignons, gingembre et épices (dans un sachet) dans 4 l d'eau. Frémir 4 h en écumant, assaisonner de sauce de poisson et de sucre, puis filtrer.","Cuire les nouilles, les répartir dans les bols et ajouter la viande crue tranchée.","Verser le bouillon bouillant dessus (il cuit la viande). Servir avec les herbes, le soja, le citron vert et le piment."]},

{id:"gyozas",nom:"Gyozas au porc",pays:"Japon",zone:"Asie",cat:"Plat",diff:3,prep:60,cuis:15,repos:10,pers:4,tags:[],ill:"dumpling",h:36,
desc:"Raviolis grillés puis cuits à la vapeur, croustillants dessous et tendres dessus.",
ing:[[30,"feuilles","à gyoza"],[250,"g","porc haché"],[150,"g","chou chinois"],[2,"","oignons nouveaux"],[2,"gousses","d'ail"],[10,"g","gingembre"],[1,"c. à s.","sauce soja"],[1,"c. à c.","huile de sésame"],"Cuisson et sauce",[2,"c. à s.","huile"],[10,"cl","eau"],[3,"c. à s.","sauce soja"],[1,"c. à s.","vinaigre de riz"],[null,"","rayu (huile pimentée)"]],
et:["Hacher finement le chou, le saler, attendre 10 min puis le presser pour retirer l'eau.","Mélanger le porc, le chou, l'oignon, l'ail, le gingembre, la sauce soja et l'huile de sésame.","Déposer 1 c. à c. de farce au centre d'une feuille, humidifier le bord et plier en demi-lune en formant 5 à 6 plis d'un côté.","Dorer les gyozas dans l'huile 2 min, jusqu'à ce que le dessous soit doré.","Verser l'eau, couvrir aussitôt et cuire 4 à 5 min à la vapeur, puis découvrir et laisser recroustiller 1 min.","Sauce : mélanger sauce soja, vinaigre de riz et rayu."]},

{id:"riz-cantonais",nom:"Riz cantonais",pays:"Chine",zone:"Asie",cat:"Plat",diff:1,prep:15,cuis:10,repos:0,pers:4,tags:[],ill:"riz",h:50,
desc:"Riz sauté au wok avec œufs, jambon, petits pois et crevettes.",
ing:[[600,"g","riz cuit froid (de la veille)"],[3,"","œufs"],[150,"g","jambon en dés"],[150,"g","petits pois"],[100,"g","crevettes cuites"],[3,"","oignons nouveaux"],[3,"c. à s.","sauce soja"],[2,"c. à s.","huile"],[null,"","sel, poivre"]],
et:["Battre les œufs, les cuire en omelette fine dans le wok, puis réserver et couper en lanières.","Faire sauter les petits pois et le jambon 2 min dans l'huile très chaude.","Ajouter le riz, l'égrainer et le faire sauter 4 à 5 min à feu vif.","Ajouter les crevettes, l'omelette, la sauce soja et les oignons nouveaux, et mélanger 1 min."],
astuce:"Le riz de la veille, bien froid, garde des grains séparés."},

{id:"bibimbap",nom:"Bibimbap",pays:"Corée",zone:"Asie",cat:"Plat",diff:2,prep:40,cuis:20,repos:0,pers:4,tags:[],ill:"riz",h:14,
desc:"Un bol de riz garni de légumes, de bœuf mariné et d'un œuf, relevé au gochujang.",
ing:[[300,"g","riz rond (cru)"],[300,"g","bœuf émincé ou haché"],[2,"","carottes"],[1,"","courgettes"],[200,"g","épinards"],[150,"g","pousses de soja"],[4,"","champignons shiitakés"],[4,"","œufs"],"Marinade et sauce",[3,"c. à s.","sauce soja"],[1,"c. à s.","sucre"],[2,"c. à s.","huile de sésame"],[2,"gousses","d'ail"],[3,"c. à s.","gochujang"],[1,"c. à s.","graines de sésame"]],
et:["Cuire le riz.","Mariner le bœuf avec la sauce soja, le sucre, l'ail et 1 c. à s. d'huile de sésame, puis le faire sauter 3 min.","Tailler les carottes et la courgette en julienne, les shiitakés en lamelles, et les faire sauter rapidement chacun de leur côté.","Blanchir les épinards et le soja, puis les assaisonner d'huile de sésame et de sel.","Cuire les œufs au plat en gardant le jaune coulant.","Dans chaque bol : le riz, les légumes en sections, le bœuf et l'œuf au centre. Servir avec le gochujang détendu d'un peu d'eau et de sésame, et tout mélanger avant de manger."]},

{id:"chili",nom:"Chili con carne",pays:"États-Unis",zone:"Amériques",cat:"Plat",diff:1,prep:15,cuis:75,repos:0,pers:6,tags:[],ill:"cocotte",h:5,
desc:"Le plat mijoté tex-mex au bœuf, aux haricots rouges et aux épices.",
ing:[[600,"g","bœuf haché"],[2,"","oignons"],[1,"","poivrons rouges"],[3,"gousses","d'ail"],[800,"g","tomates concassées"],[500,"g","haricots rouges cuits"],[2,"c. à c.","cumin"],[2,"c. à c.","chili en poudre"],[1,"c. à c.","origan"],[2,"c. à s.","huile"],[null,"","sel, poivre"]],
et:["Faire revenir les oignons et le poivron en dés dans l'huile.","Ajouter la viande et la dorer en l'émiettant, puis l'ail et les épices pendant 1 min.","Ajouter les tomates et 20 cl d'eau, et mijoter 45 min à couvert.","Ajouter les haricots égouttés et cuire 15 min à découvert.","Servir avec du riz, de la crème, du cheddar ou de la coriandre."]},

{id:"ceviche",nom:"Ceviche",pays:"Pérou",zone:"Amériques",cat:"Plat",diff:1,prep:20,cuis:0,repos:10,pers:4,tags:[],ill:"poisson",h:195,
desc:"Poisson cru « cuit » minute dans le citron vert, avec oignon rouge et piment.",
ing:[[600,"g","poisson blanc très frais (bar, daurade)"],[8,"","citrons verts (jus)"],[1,"","oignons rouges"],[1,"","piments (ají ou rouge)"],[0.5,"bottes","de coriandre"],[1,"","patates douces cuites (facultatif)"],[null,"","sel"]],
et:["Couper le poisson en cubes de 2 cm et le réserver au frais.","Émincer très finement l'oignon et le rincer à l'eau froide.","Saler le poisson, ajouter le piment ciselé, puis le jus de citron à hauteur.","Laisser mariner 5 à 10 min maximum : l'extérieur devient opaque.","Ajouter l'oignon et la coriandre, et servir aussitôt avec des rondelles de patate douce."],
astuce:"Utiliser un poisson extra-frais, ou congelé 48 h au préalable par sécurité."},

{id:"fish-chips",nom:"Fish and chips",pays:"Royaume-Uni",zone:"Europe",cat:"Plat",diff:2,prep:25,cuis:20,repos:0,pers:4,tags:[],ill:"poisson",h:210,
desc:"Cabillaud en pâte à la bière et frites cuites deux fois.",
ing:[[4,"","filets de cabillaud épais"],[1,"kg","pommes de terre (bintje)"],[200,"g","farine"],[1,"c. à c.","levure chimique"],[25,"cl","bière blonde bien froide"],[2,"l","huile pour friture"],[null,"","sel, citron, vinaigre de malt"]],
et:["Couper les pommes de terre en grosses frites, les rincer et les sécher.","Première cuisson des frites à 150 °C pendant 6 à 7 min, puis égoutter.","Mélanger la farine, la levure et le sel, puis ajouter la bière froide pour obtenir une pâte lisse et épaisse.","Sécher le poisson, le fariner et le tremper dans la pâte.","Frire à 180 °C 5 à 6 min jusqu'à ce qu'il soit doré.","Seconde cuisson des frites à 180 °C pendant 2 à 3 min. Servir avec du citron, du vinaigre de malt et des petits pois."]},

{id:"goulash",nom:"Goulash",pays:"Hongrie",zone:"Europe",cat:"Plat",diff:2,prep:25,cuis:150,repos:0,pers:6,tags:[],ill:"cocotte",h:16,
desc:"Soupe-ragoût de bœuf au paprika, généreuse et réconfortante.",
ing:[[1.2,"kg","bœuf (paleron)"],[3,"","oignons"],[2,"","poivrons"],[3,"c. à s.","paprika doux de Hongrie"],[1,"c. à c.","carvi"],[2,"gousses","d'ail"],[2,"","tomates"],[3,"","pommes de terre"],[1.5,"l","bouillon de bœuf"],[3,"c. à s.","saindoux ou huile"],[null,"","sel"]],
et:["Faire fondre les oignons émincés dans la graisse pendant 10 min.","Hors du feu, ajouter le paprika (il brûle vite), le carvi et l'ail, puis mélanger.","Ajouter la viande en cubes, remettre sur le feu et la dorer légèrement.","Mouiller avec le bouillon et mijoter 1 h 30 à couvert.","Ajouter les poivrons, les tomates et les pommes de terre en dés, et cuire 40 min. Servir avec du pain."]},

{id:"mafe",nom:"Mafé de poulet",pays:"Sénégal",zone:"Afrique & Moyen-Orient",cat:"Plat",diff:2,prep:20,cuis:70,repos:0,pers:6,tags:[],ill:"cocotte",h:26,
desc:"Poulet et légumes mijotés dans une sauce riche à la pâte d'arachide.",
ing:[[6,"","cuisses de poulet"],[200,"g","pâte d'arachide non sucrée"],[2,"","oignons"],[3,"gousses","d'ail"],[2,"c. à s.","concentré de tomate"],[400,"g","tomates concassées"],[3,"","carottes"],[1,"","patates douces"],[250,"g","chou vert"],[1,"","piments"],[1,"","cubes de bouillon"],[2,"c. à s.","huile"],[null,"","sel"]],
et:["Dorer les morceaux de poulet dans l'huile et les réserver.","Faire revenir les oignons et l'ail, ajouter le concentré et les tomates, et cuire 5 min.","Délayer la pâte d'arachide dans 50 cl d'eau chaude et la verser. Remettre le poulet, ajouter le cube et le piment entier.","Mijoter 30 min.","Ajouter les légumes en gros morceaux et cuire 30 min en remuant souvent (la sauce attache facilement). Servir avec du riz blanc."]},

{id:"colombo",nom:"Colombo de poulet",pays:"Antilles",zone:"Amériques",cat:"Plat",diff:2,prep:20,cuis:60,repos:60,pers:6,tags:[],ill:"cocotte",h:46,
desc:"Le curry antillais, parfumé au colombo et au citron vert.",
ing:[[1.5,"kg","poulet en morceaux"],[3,"c. à s.","poudre de colombo"],[2,"","oignons"],[4,"gousses","d'ail"],[1,"","piments antillais"],[2,"","citrons verts"],[2,"","courgettes"],[1,"","aubergines"],[2,"","pommes de terre"],[2,"branches","de thym"],[2,"c. à s.","huile"],[null,"","sel"]],
et:["Mariner le poulet 1 h avec le jus de citron vert, l'ail écrasé, 1 c. à s. de colombo et du sel.","Dorer le poulet dans l'huile et ajouter les oignons émincés.","Saupoudrer du reste de colombo et remuer 1 min.","Ajouter les légumes en morceaux, le thym, le piment entier (sans le percer) et de l'eau à mi-hauteur.","Mijoter 45 min à couvert. Retirer le piment et servir avec du riz."]},

/* ───────── Desserts ───────── */
{id:"crepes",nom:"Crêpes",pays:"France",zone:"Europe",cat:"Dessert",diff:1,prep:10,cuis:30,repos:60,pers:4,tags:["vegetarien"],ill:"crepe",h:40,
desc:"La pâte de base pour une quinzaine de crêpes fines.",
ing:[[250,"g","farine"],[4,"","œufs"],[50,"cl","lait"],[50,"g","beurre fondu"],[1,"c. à s.","sucre"],[1,"pincées","de sel"],[null,"","rhum ou fleur d'oranger (facultatif)"]],
et:["Mélanger la farine, le sucre et le sel. Creuser un puits et y casser les œufs.","Verser le lait petit à petit en fouettant pour éviter les grumeaux.","Ajouter le beurre fondu et l'arôme.","Laisser reposer 1 h.","Cuire dans une poêle chaude légèrement beurrée, environ 1 min par face."]},

{id:"mousse-chocolat",nom:"Mousse au chocolat",pays:"France",zone:"Europe",cat:"Dessert",diff:1,prep:20,cuis:5,repos:240,pers:6,tags:["vegetarien"],ill:"verrine",h:22,
desc:"Aérienne et intense, avec seulement quatre ingrédients.",
ing:[[200,"g","chocolat noir (60 à 70 %)"],[6,"","œufs"],[30,"g","sucre"],[1,"pincées","de sel"]],
et:["Faire fondre le chocolat au bain-marie et le laisser tiédir.","Séparer les blancs des jaunes, et incorporer les jaunes au chocolat.","Monter les blancs en neige avec le sel, en ajoutant le sucre à la fin pour les serrer.","Incorporer un tiers des blancs vivement, puis le reste délicatement à la maryse.","Répartir dans des verrines et réfrigérer au moins 4 h."],
astuce:"Contient des œufs crus : à éviter pour les femmes enceintes et les jeunes enfants."},

{id:"tarte-pommes",nom:"Tarte aux pommes",pays:"France",zone:"Europe",cat:"Dessert",diff:2,prep:30,cuis:50,repos:30,pers:8,tags:["vegetarien"],ill:"tarte",h:30,
desc:"Pâte sucrée maison, compote et rosace de pommes caramélisées.",
ing:["Pâte sucrée",[250,"g","farine"],[125,"g","beurre froid"],[70,"g","sucre"],[1,"","œufs"],[1,"pincées","de sel"],"Garniture",[6,"","pommes (golden ou reinette)"],[40,"g","sucre"],[30,"g","beurre"],[1,"sachets","de sucre vanillé"],[2,"c. à s.","confiture d'abricot"]],
et:["Sabler la farine, le sucre, le sel et le beurre en dés, ajouter l'œuf et former une boule. 30 min au frais.","Préchauffer le four à 180 °C. Faire une compote rapide avec 2 pommes, 20 g de sucre et le sucre vanillé (10 min).","Étaler la pâte dans un moule de 26 cm et la garnir de compote.","Disposer les 4 autres pommes en fines lamelles en rosace, parsemer du reste de sucre et de noisettes de beurre.","Cuire 35 à 40 min.","Napper de confiture d'abricot chauffée pour faire briller."]},

{id:"creme-brulee",nom:"Crème brûlée",pays:"France",zone:"Europe",cat:"Dessert",diff:2,prep:15,cuis:60,repos:180,pers:6,tags:["vegetarien"],ill:"ramequin",h:42,
desc:"Une crème vanillée cuite doucement, sous une fine couche de caramel craquant.",
ing:[[50,"cl","crème liquide entière"],[6,"","jaunes d'œufs"],[80,"g","sucre"],[1,"gousses","de vanille"],[60,"g","cassonade"]],
et:["Préchauffer le four à 100 °C.","Chauffer la crème avec la gousse de vanille fendue et grattée, puis laisser infuser 10 min.","Mélanger les jaunes et le sucre sans faire mousser, puis verser la crème tiède en remuant.","Répartir dans 6 ramequins plats et cuire 50 à 60 min : le centre doit rester juste tremblotant.","Laisser refroidir puis réfrigérer 3 h.","Au moment de servir, saupoudrer de cassonade et caraméliser au chalumeau."]},

{id:"tiramisu",nom:"Tiramisu",pays:"Italie",zone:"Europe",cat:"Dessert",diff:1,prep:25,cuis:0,repos:360,pers:6,tags:["vegetarien"],ill:"verrine",h:28,
desc:"Mascarpone, café et biscuits à la cuillère, sous un voile de cacao.",
ing:[[250,"g","mascarpone"],[3,"","œufs"],[80,"g","sucre"],[24,"","biscuits à la cuillère"],[30,"cl","café fort froid"],[3,"c. à s.","marsala ou amaretto (facultatif)"],[2,"c. à s.","cacao amer"]],
et:["Séparer les blancs des jaunes.","Fouetter les jaunes et le sucre jusqu'à ce qu'ils blanchissent, puis ajouter le mascarpone.","Monter les blancs en neige et les incorporer délicatement.","Tremper rapidement les biscuits dans le café (et l'alcool) et en tapisser le plat.","Alterner les couches de crème et de biscuits, en finissant par la crème.","Réfrigérer au moins 6 h et saupoudrer de cacao au moment de servir."]},

{id:"fondant-chocolat",nom:"Fondant au chocolat",pays:"France",zone:"Europe",cat:"Dessert",diff:1,prep:15,cuis:20,repos:0,pers:6,tags:["vegetarien"],ill:"gateau",h:20,
desc:"Un gâteau au cœur à peine cuit, prêt en 35 minutes.",
ing:[[200,"g","chocolat noir"],[150,"g","beurre"],[150,"g","sucre"],[4,"","œufs"],[50,"g","farine"],[1,"pincées","de sel"]],
et:["Préchauffer le four à 180 °C.","Faire fondre le chocolat et le beurre ensemble.","Fouetter les œufs et le sucre, ajouter le chocolat fondu, puis la farine et le sel.","Verser dans un moule de 22 cm beurré.","Cuire 18 à 22 min : le centre doit rester légèrement tremblotant. Laisser tiédir avant de démouler."]},

{id:"cheesecake",nom:"Cheesecake new-yorkais",pays:"États-Unis",zone:"Amériques",cat:"Dessert",diff:3,prep:30,cuis:70,repos:540,pers:10,tags:["vegetarien"],ill:"gateau",h:45,
desc:"Dense et crémeux, sur une base de biscuits croquante.",
ing:["Base",[200,"g","biscuits type digestive"],[80,"g","beurre fondu"],"Appareil",[800,"g","fromage frais type Philadelphia, à température ambiante"],[200,"g","sucre"],[3,"","œufs"],[20,"cl","crème aigre (ou crème fraîche épaisse)"],[2,"c. à s.","farine"],[1,"","citrons (zeste)"],[1,"c. à c.","extrait de vanille"]],
et:["Préchauffer le four à 160 °C. Mixer les biscuits, les mélanger au beurre, tasser dans un moule à charnière de 24 cm et cuire 10 min.","Lisser le fromage avec le sucre et la farine à vitesse lente, ajouter la crème, la vanille et le zeste.","Incorporer les œufs un par un, sans faire entrer d'air.","Verser sur la base et cuire 1 h, idéalement au bain-marie (moule emballé d'aluminium) : bords pris, centre tremblotant.","Éteindre le four et laisser le gâteau 1 h dedans, porte entrouverte.","Réfrigérer une nuit avant de démouler."]},

{id:"baklava",nom:"Baklava aux pistaches",pays:"Turquie",zone:"Afrique & Moyen-Orient",cat:"Dessert",diff:3,prep:45,cuis:50,repos:240,pers:12,tags:["vegetarien"],ill:"gateau",h:85,
desc:"Feuilles de filo, pistaches et sirop : croustillant et fondant à la fois.",
ing:[[20,"feuilles","de pâte filo"],[300,"g","pistaches (ou noix) hachées"],[200,"g","beurre clarifié fondu"],[1,"c. à c.","cannelle (facultatif)"],"Sirop",[300,"g","sucre"],[25,"cl","eau"],[1,"c. à s.","jus de citron"],[1,"c. à s.","miel"]],
et:["Sirop : faire bouillir le sucre et l'eau 10 min, ajouter le citron et le miel, puis laisser refroidir complètement.","Préchauffer le four à 170 °C et beurrer un plat d'environ 20 × 30 cm.","Superposer 10 feuilles de filo en beurrant chacune, puis répartir les pistaches mélangées à la cannelle.","Couvrir des 10 feuilles restantes, beurrées une à une.","Découper en losanges jusqu'au fond avant la cuisson, puis cuire 45 à 50 min jusqu'à ce que ce soit doré.","Verser le sirop froid sur la baklava brûlante et laisser imbiber 4 h."]},

{id:"pasteis-nata",nom:"Pastéis de nata",pays:"Portugal",zone:"Europe",cat:"Dessert",diff:3,prep:40,cuis:20,repos:30,pers:12,tags:["vegetarien"],ill:"tarte",h:40,
desc:"Petits flans portugais dans une pâte feuilletée croustillante.",
ing:[[1,"","rouleaux de pâte feuilletée pur beurre"],"Crème",[150,"g","sucre"],[10,"cl","eau"],[1,"bâtons","de cannelle"],[1,"","citrons (zeste en ruban)"],[30,"cl","lait entier"],[30,"g","farine"],[6,"","jaunes d'œufs"],[null,"","cannelle en poudre"]],
et:["Rouler la pâte feuilletée bien serrée en boudin, réfrigérer 30 min puis couper 12 tranches.","Placer chaque tranche dans un moule à muffins et l'étaler au pouce en remontant sur les bords (fine au fond).","Sirop : faire bouillir le sucre, l'eau, la cannelle et le zeste pendant 3 min.","Délayer la farine dans un peu de lait, ajouter le reste et cuire en fouettant jusqu'à épaississement. Ajouter le sirop filtré, puis, hors du feu, les jaunes.","Préchauffer le four au maximum (250 à 280 °C).","Remplir les fonds aux trois quarts et cuire 12 à 15 min, jusqu'à l'apparition de taches caramélisées. Saupoudrer de cannelle."]},

/* ───────── Accompagnements & boissons ───────── */
{id:"naan",nom:"Naans",pays:"Inde",zone:"Asie",cat:"Accompagnement",diff:2,prep:20,cuis:15,repos:90,pers:6,tags:["vegetarien"],ill:"galette",h:38,
desc:"Pains moelleux au yaourt, cuits à la poêle, pour 6 naans.",
ing:[[400,"g","farine"],[150,"g","yaourt nature"],[15,"cl","lait tiède"],[7,"g","levure boulangère sèche"],[1,"c. à c.","sucre"],[1,"c. à c.","sel"],[2,"c. à s.","huile"],[40,"g","beurre fondu (à l'ail, si on aime)"]],
et:["Délayer la levure et le sucre dans le lait tiède, et attendre 10 min.","Mélanger la farine et le sel, ajouter le yaourt, le lait et l'huile, puis pétrir 8 min (la pâte est souple et un peu collante).","Couvrir et laisser lever 1 h 30.","Diviser en 6 et étaler en gouttes de 5 mm d'épaisseur.","Cuire à sec dans une poêle en fonte très chaude 1 à 2 min, jusqu'à l'apparition de bulles, puis retourner 1 min.","Badigeonner aussitôt de beurre fondu."]},

{id:"the-menthe",nom:"Thé à la menthe",pays:"Maroc",zone:"Afrique & Moyen-Orient",cat:"Boisson",diff:1,prep:5,cuis:10,repos:0,pers:6,tags:["vegan"],ill:"the",h:130,
desc:"Le thé vert à la menthe fraîche, servi mousseux.",
ing:[[1.5,"c. à s.","thé vert gunpowder"],[1,"bottes","de menthe fraîche"],[75,"cl","eau"],[60,"g","sucre (à ajuster)"]],
et:["Porter l'eau à ébullition.","Mettre le thé dans la théière, verser un fond d'eau chaude, remuer et jeter cette eau : cela « lave » le thé et réduit son amertume.","Ajouter la menthe tassée, le sucre, puis l'eau bouillante.","Laisser infuser 3 à 4 min à feu doux, sans faire bouillir.","Servir en versant de haut pour faire mousser, et reverser 2 à 3 verres dans la théière pour bien mélanger."]}
];
