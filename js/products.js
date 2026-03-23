const productDetails = {
    // CARROSSERIES & ÉCLAIRAGES
    'parechoc': {
        title: 'Parechoc',
        description: 'Bienvenue chez AAPT, votre spécialiste en pare-chocs de toutes les grandes marques asiatiques disponibles en Tunisie. Que vous recherchiez des pièces pour MG, KIA, Hyundai, Geely, Chery, Haval, Dongfeng ou Suzuki, nous proposons une large gamme de pare-chocs de haute qualité, adaptés à tous les modèles.',
        products: ['Pare-chocs avant et arrière', 'Grilles et calandres', 'Renforts de pare-chocs', 'Absorbeurs de chocs', 'Moulures et garnitures'],
        images: [
            'img/products/Carrosseries %26 éclairages/Parechoc/Parechoc-2.webp',
            'img/products/Carrosseries %26 éclairages/Parechoc/Parechoc-3.webp',
            'img/products/Carrosseries %26 éclairages/Parechoc/Parechoc.webp'
        ]
    },
    'porte-et-capot': {
        title: 'Porte et Capot',
        description: 'Chez AAPT, nous sommes fiers de proposer une vaste gamme de portes et capots pour tous types de véhicules asiatiques. Que vous cherchiez une pièce de rechange pour votre MG, KIA ou Hyundai, nous avons la solution adaptée à vos besoins avec une qualité OEM garantie.',
        products: ['Portes avant et arrière', 'Capots moteur', 'Hayons et coffres', 'Charnières et mécanismes', 'Serrures de porte'],
        images: [
            'img/products/Carrosseries %26 éclairages/Porte-et-Capot/Porte-et-Capot-2.webp',
            'img/products/Carrosseries %26 éclairages/Porte-et-Capot/Porte-et-Capot.webp'
        ]
    },
    'ailes-et-panneaux': {
        title: 'Ailes et Panneaux Latéraux',
        description: 'Chez AAPT, nous proposons une vaste gamme d\'ailes et panneaux latéraux pour tous types de véhicules asiatiques. Nous garantissons qualité, durabilité et compatibilité parfaite avec votre véhicule MG, KIA, Hyundai, Geely, Chery, Haval, Dongfeng ou Suzuki.',
        products: ['Ailes avant et arrière', 'Panneaux de porte', 'Bas de caisse', 'Passages de roue', 'Extensions d\'ailes'],
        images: [
            'img/products/Carrosseries %26 éclairages/Ailes-et-Panneaux-Latéraux/Ailes-et-Panneaux-Latéraux-2.webp',
            'img/products/Carrosseries %26 éclairages/Ailes-et-Panneaux-Latéraux/Ailes-et-Panneaux-Latéraux.webp'
        ]
    },
    'retroviseur': {
        title: 'Rétroviseur',
        description: 'Chez AAPT, nous vous proposons une large gamme de rétroviseurs pour tous les modèles et marques asiatiques populaires en Tunisie. Que vous recherchiez des rétroviseurs pour MG, KIA, Hyundai ou tout autre véhicule asiatique, nous avons la solution adaptée à vos besoins.',
        products: ['Rétroviseurs complets', 'Miroirs de remplacement', 'Coques de rétroviseur', 'Mécanismes de réglage', 'Clignotants intégrés'],
        images: [
            'img/products/Carrosseries %26 éclairages/Rétroviseur/Rétroviseur-2.webp',
            'img/products/Carrosseries %26 éclairages/Rétroviseur/Rétroviseur.webp'
        ]
    },
    'vitre': {
        title: 'Vitre',
        description: 'Bienvenue chez AAPT, la référence pour tous vos besoins en vitres automobiles. Nous vous proposons une large gamme de produits pour toutes les marques asiatiques disponibles en Tunisie : pare-brise, vitres latérales, lunette arrière et plus.',
        products: ['Pare-brise', 'Vitres latérales', 'Lunette arrière', 'Vitres de custode', 'Joints et accessoires'],
        images: [
            'img/products/Carrosseries %26 éclairages/Vitre/Vitre-2.webp',
            'img/products/Carrosseries %26 éclairages/Vitre/Vitre.webp'
        ]
    },
    'optique-avant': {
        title: 'Optique Avant',
        description: 'Chez AAPT, nous comprenons l\'importance des optiques avant pour la sécurité et l\'esthétique de votre véhicule. Que ce soit pour remplacer des phares endommagés ou améliorer la visibilité nocturne, nous proposons une large gamme d\'optiques avant de haute qualité, adaptées à tous les modèles asiatiques.',
        products: ['Phares halogènes', 'Phares LED', 'Phares Xénon (HID)', 'Feux de jour (DRL)', 'Feux avant complets et accessoires'],
        images: [
            'img/products/Carrosseries %26 éclairages/Optique-avant/Optique-avant-2.webp',
            'img/products/Carrosseries %26 éclairages/Optique-avant/Optique-avant.webp'
        ]
    },
    'feu-arriere': {
        title: 'Feu Arrière',
        description: 'Chez AAPT, nous savons que la sécurité et la visibilité de votre véhicule sont essentielles. C\'est pourquoi nous proposons une large gamme de feux arrière adaptés à toutes les marques et modèles asiatiques en Tunisie. Nos feux arrière sont de haute qualité, fiables et durables.',
        products: ['Feux arrière complets', 'Platines et supports', 'Verres de feu arrière', 'Feux stop additionnels', 'Ampoules et LED'],
        images: [
            'img/products/Carrosseries %26 éclairages/Feu-arrière/Feu-arrière-2.webp',
            'img/products/Carrosseries %26 éclairages/Feu-arrière/Feu-arrière.webp'
        ]
    },
    'feu-clignotant': {
        title: 'Feu Clignotant',
        description: 'Chez AAPT, nous savons à quel point la sécurité sur la route est essentielle. Les feux clignotants jouent un rôle crucial pour signaler vos intentions aux autres conducteurs et garantir une conduite sûre. Que ce soit pour indiquer un changement de direction ou une situation d\'urgence, un feu clignotant fonctionnel est indispensable.',
        products: ['Clignotants avant', 'Répétiteurs latéraux', 'Clignotants intégrés aux rétroviseurs', 'Ampoules clignotantes', 'Relais de clignotant'],
        images: [
            'img/products/Carrosseries %26 éclairages/Feu-clignotant/Feu-clignotant-2.webp',
            'img/products/Carrosseries %26 éclairages/Feu-clignotant/Feu-clignotant.webp'
        ]
    },
    'antibrouillard': {
        title: 'Antibrouillard',
        description: 'Chez AAPT, nous savons que la sécurité sur la route est primordiale, surtout lors de conditions météorologiques difficiles. Nos phares antibrouillard vous assurent une visibilité optimale et réduisent les risques d\'accident en brouillard, pluie ou neige.',
        products: ['Phares antibrouillard avant', 'Phares antibrouillard arrière', 'Grilles d\'antibrouillard', 'Ampoules antibrouillard', 'Kits d\'installation'],
        images: [
            'img/products/Carrosseries %26 éclairages/Antibrouillard/Antibrouillard-2.webp',
            'img/products/Carrosseries %26 éclairages/Antibrouillard/Antibrouillard.webp'
        ]
    },

    // PIÈCES ÉLECTRIQUES
    'alternateur': {
        title: 'Alternateur',
        description: 'Chez AAPT, nous sommes fiers de proposer une large gamme d\'alternateurs de haute qualité pour tous types de véhicules asiatiques (MG, KIA, Hyundai, etc.). Transforme l\'énergie mécanique du moteur en électricité pour alimenter les équipements électroniques et recharger la batterie.',
        products: ['Alternateurs complets', 'Régulateurs de tension', 'Poulies d\'alternateur', 'Composants internes électriques'],
        images: [
            'img/products/Pieces Electriques/Alternateur/alternateur-02.webp',
            'img/products/Pieces Electriques/Alternateur/alternateur-03.webp'
        ]
    },
    'demarreur': {
        title: 'Démarreur',
        description: 'Chez AAPT, nous savons qu\'un bon démarreur est essentiel pour assurer un démarrage rapide, fiable et performant de votre véhicule asiatique. Large gamme de démarreurs issus des meilleures conceptions OEM pour une durabilité maximale.',
        products: ['Démarreurs complets', 'Relais de démarreur', 'Pignons et lanceurs', 'Composants internes'],
        images: [
            'img/products/Pieces Electriques/Démarreur/demarreur-01.webp',
            'img/products/Pieces Electriques/Démarreur/demarreur-02.webp'
        ]
    },
    'bendix-demarreur': {
        title: 'Bendix démarreur',
        description: 'Le Bendix est un élément essentiel du système de démarrage. Il permet de transmettre le mouvement du démarreur au volant moteur. AAPT vous propose des Bendix fiables, résistants et performants pour assurer une longue durée de vie de votre démarreur.',
        products: ['Lanceurs Bendix', 'Pignons d\'entraînement', 'Ressorts et mécanismes'],
        images: [
            'img/products/Pieces Electriques/Bendix démarreur/bendix-01.webp',
            'img/products/Pieces Electriques/Bendix démarreur/bendix-02.webp'
        ]
    },
    'rotor': {
        title: 'Rotor',
        description: 'Découvrez notre large gamme de rotors pour véhicules asiatiques. Produisant le champ magnétique essentiel à votre alternateur, nos pièces garantissent des produits fiables, performants et conformes aux standards d’origine.',
        products: ['Rotors d\'alternateur', 'Composants magnétiques', 'Arbres de transmission d\'alternateur'],
        images: [
            'img/products/Pieces Electriques/Rotor/demarreur-01_1.webp',
            'img/products/Pieces Electriques/Rotor/rotor-1024x630.webp'
        ]
    },
    'stator': {
        title: 'Stator',
        description: 'Le stator est un composant clé du système électrique de votre véhicule, assurant la production d’électricité de votre alternateur. Nos stators sont durables, performants, et adaptés aux marques asiatiques comme MG et Hyundai.',
        products: ['Stators d\'alternateur', 'Bobines fixes', 'Connectiques stator'],
        images: [
            'img/products/Pieces Electriques/Stator/rotor-1024x630_1.webp',
            'img/products/Pieces Electriques/Stator/stator-01.webp'
        ]
    },
    'bobine-allumage': {
        title: 'Bobine allumage',
        description: 'AAPT propose une large gamme de bobines d’allumage pour véhicules asiatiques. Une qualité certifiée pour assurer un allumage efficace, réduisant les risques de ratés et optimisant la consommation de carburant.',
        products: ['Bobines d\'allumage individuelles', 'Packs de bobines', 'Modules d\'allumage électronique'],
        images: [
            'img/products/Pieces Electriques/Bobine allumage/bobine-allumage-01.webp',
            'img/products/Pieces Electriques/Bobine allumage/bobine-allumage-02.webp'
        ]
    },
    'fils-bougie': {
        title: 'Fils bougie',
        description: 'AAPT propose une sélection de fils de bougie de haute qualité. Nos fils bougie assurent une transmission optimale de l\'étincelle du système d\'allumage, garantissant une combustion efficace et une performance moteur maximale.',
        products: ['Faisceaux d\'allumage', 'Câbles de bougie haute tension', 'Isolants thermiques'],
        images: [
            'img/products/Pieces Electriques/Fils bougie/1.webp',
            'img/products/Pieces Electriques/Fils bougie/2.webp'
        ]
    },
    'pompe-a-essence': {
        title: 'Pompe à essence',
        description: 'Une large gamme de pompes à essence pour tous les modèles asiatiques (MG, KIA, Chery, etc.). Testées et approuvées pour leur fiabilité, elles garantissent une alimentation en carburant régulière pour votre moteur.',
        products: ['Pompes à carburant immergées', 'Modules de jauge de carburant', 'Pompes haute pression', 'Filtres intégrés'],
        images: [
            'img/products/Pieces Electriques/Pompe a essence/pompe-carburant-01.webp',
            'img/products/Pieces Electriques/Pompe a essence/pompe-carburant-02.webp'
        ]
    },
    'sonde-lambda': {
        title: 'Sonde lambda',
        description: 'La sonde lambda mesure la quantité d’oxygène dans les gaz d’échappement. AAPT vous fournit des pièces neuves et conformes aux standards d’origine (OEM) pour réduire les émissions polluantes et protéger votre moteur.',
        products: ['Sondes lambda avant catalyseur', 'Sondes lambda arrière catalyseur', 'Capteurs d\'oxygène large bande'],
        images: [
            'img/products/Pieces Electriques/Sonde lambda/11.webp',
            'img/products/Pieces Electriques/Sonde lambda/2_1.webp'
        ]
    },
    'jeu-de-charbons': {
        title: 'Jeu de Charbons',
        description: 'Un large choix de jeux de charbons pour démarreurs et alternateurs, adaptés aux véhicules asiatiques. Une qualité fiable pour garantir la longévité de vos équipements électriques rotatifs.',
        products: ['Jeux de balais d\'alternateur', 'Charbons de démarreur', 'Ressorts de maintien'],
        images: [
            'img/products/Pieces Electriques/Jeu de Charbons/CHARBON-01.webp',
            'img/products/Pieces Electriques/Jeu de Charbons/CHARBON-02.webp'
        ]
    },
    'porte-charbons': {
        title: 'Porte charbons',
        description: 'Chaque porte-charbon proposé par AAPT est rigoureusement sélectionné pour assurer un fonctionnement optimal de votre alternateur ou démarreur. Une pièce clé pour maintenir votre véhicule en parfait état de marche.',
        products: ['Supports de balais', 'Porte-charbons équipés', 'Ensembles porte-charbons avec régulateur'],
        images: [
            'img/products/Pieces Electriques/Porte charbons/P.CHARBON-01.webp',
            'img/products/Pieces Electriques/Porte charbons/P.CHARBON-02.webp'
        ]
    },

    // PIÈCES MOTEUR
    'kit-chaine-de-distribution': {
        title: 'Kit chaîne de distribution',
        description: 'AAPT vous propose une large gamme de kits de chaîne de distribution. Conformité stricte aux standards constructeurs pour prévenir les problèmes mécaniques coûteux et assurer la longévité de votre moteur.',
        products: ['Chaînes de distribution', 'Tendeurs hydrauliques et mécaniques', 'Pignons et rails de guidage'],
        images: [
            'img/products/Pieces Moteur/Kit chaine de distribution/2.webp',
            'img/products/Pieces Moteur/Kit chaine de distribution/KIT-CHAINE.webp'
        ]
    },
    'pompe-a-eau': {
        title: 'Pompe à eau',
        description: 'Nos pompes à eau assurent le refroidissement optimal du moteur, garantissant performance et longévité à votre véhicule MG, Hyundai, KIA ou Geely. Pièces certifiées OEM pour éviter toute surchauffe.',
        products: ['Pompes à eau mécaniques', 'Pompes à eau électriques', 'Joints d\'étanchéité'],
        images: [
            'img/products/Pieces Moteur/Pompe a eau/4.webp',
            'img/products/Pieces Moteur/Pompe a eau/5.webp'
        ]
    },
    'pompe-a-huile': {
        title: 'Pompe à huile',
        description: 'Une pompe à huile de qualité assure une lubrification optimale et prolonge la durée de vie de votre moteur. Des pièces fiables conformes aux normes internationales, prêtes à équiper votre véhicule asiatique.',
        products: ['Pompes à huile complètes', 'Rotors et pignons internes', 'Crépines d\'aspiration'],
        images: [
            'img/products/Pieces Moteur/Pompe a huile/pompe-a-huile.webp',
            'img/products/Pieces Moteur/Pompe a huile/pompe-a-huile01.webp'
        ]
    },
    'culasse-et-soupapes': {
        title: 'Culasse et soupapes',
        description: 'AAPT met à votre disposition une sélection rigoureuse de culasses et soupapes de haute technologie. Notre expertise technique vous garantit des pièces assurant la compression parfaite de votre bloc moteur.',
        products: ['Culasses nues et équipées', 'Soupapes d\'admission et d\'échappement', 'Joints de culasse', 'Poussoirs et ressorts de soupape'],
        images: [
            'img/products/Pieces Moteur/Culasse et soupapes/culasse.webp',
            'img/products/Pieces Moteur/Culasse et soupapes/soupape-936x1024.webp'
        ]
    },
    'radiateur': {
        title: 'Radiateur',
        description: 'AAPT propose des radiateurs en aluminium ou à échangeurs multiples de première qualité pour dissiper la chaleur de votre moteur. Essentiel pour maintenir une température de fonctionnement idéale, particulièrement dans les environnements exigeants.',
        products: ['Radiateurs de refroidissement moteur', 'Bouchons de radiateur', 'Vases d\'expansion'],
        images: [
            'img/products/Pieces Moteur/Radiateur/rad-01.webp',
            'img/products/Pieces Moteur/Radiateur/rad-02.webp'
        ]
    },
    'vanne-egr': {
        title: 'Vanne EGR',
        description: 'La Vanne EGR (Exhaust Gas Recirculation) limite les émissions de gaz toxiques de votre voiture tout en améliorant la combustion. Nos vannes EGR de qualité OEM vous assurent le respect des normes environnementales et des performances fluides.',
        products: ['Vannes EGR pneumatiques et électriques', 'Refroidisseurs de gaz d\'échappement', 'Joints de vanne EGR'],
        images: [
            'img/products/Pieces Moteur/Vanne ERG/45.webp',
            'img/products/Pieces Moteur/Vanne ERG/erg.webp'
        ]
    },
    'chemise-piston': {
        title: 'Chemise & piston',
        description: 'La performance de votre moteur dépend de chaque mouvement de piston. Nos chemises, pistons et segments fabriqués sous les plus hautes tolérances vous assurent le regain de puissance et la fiabilité dont votre moteur a besoin.',
        products: ['Pistons complets (avec segments et axes)', 'Chemises de cylindre', 'Kits de réfection moteur'],
        images: [
            'img/products/Pieces Moteur/Chemise %26 piston/CHEM-PISTON-03.webp',
            'img/products/Pieces Moteur/Chemise %26 piston/f.webp'
        ]
    },
    'jeu-de-segment': {
        title: 'Jeu de segment',
        description: 'Essentiels pour la compression et l’étanchéité, nos jeux de segments restaurent la vitalité de votre moteur tout en empêchant la consommation d’huile anormale. Approuvés pour les modèles MG, Hyundai, Chery, etc.',
        products: ['Segments coup-de-feu', 'Segments d\'étanchéité', 'Segments racleurs d\'huile'],
        images: [
            'img/products/Pieces Moteur/Jeu de segment/Capture-decran-2025-11-06-081000.webp',
            'img/products/Pieces Moteur/Jeu de segment/Capture-decran-2025-11-06-081053.webp'
        ]
    },
    'arbre-a-came': {
        title: 'Arbre à came',
        description: 'Élément crucial du moteur contrôlant l\'ouverture et la fermeture des soupapes en synchronisation parfaite avec le vilebrequin. AAPT garantit des arbres à cames robustes pour une longévité accrue et une performance motrice restaurée.',
        products: ['Arbres à cames d\'admission', 'Arbres à cames d\'échappement', 'Poulies d\'arbre à cames', 'Capteurs de position'],
        images: [
            'img/products/Pieces Moteur/Arbre à came/ARBRE-01-1024x600.webp',
            'img/products/Pieces Moteur/Arbre à came/ARBRE-02-1024x832.webp'
        ]
    },

    // SUSPENSION & DIRECTION
    'amortisseur': {
        title: 'Amortisseur',
        description: 'Performance, Sécurité et Confort sur la Route ! Les amortisseurs jouent un rôle essentiel dans la tenue de route et le freinage. Découvrez nos références premium destinées à absorber parfaitement les aspérités de la route.',
        products: ['Amortisseurs avant et arrière', 'Jambes de force', 'Amortisseurs à gaz et hydrauliques', 'Coupelles d\'amortisseur'],
        images: [
            'img/products/Suspension %26 Direction/Amortisseur/1.webp',
            'img/products/Suspension %26 Direction/Amortisseur/555.webp'
        ]
    },
    'roulement-de-roue': {
        title: 'Roulement de roue',
        description: 'Pièce essentielle pour assurer la stabilité, la sécurité et la fluidité (sans bruit) de conduite de votre voiture. Nos roulements OEM garantissent une faible friction et une protection optimale contre la poussière et l\'humidité.',
        products: ['Roulements de roue avant', 'Roulements de roue arrière', 'Moyeux de roue complets', 'Kits de roulement'],
        images: [
            'img/products/Suspension %26 Direction/Roulement de roue/4554_1.webp',
            'img/products/Suspension %26 Direction/Roulement de roue/Capture-decran-2025-11-06-155545.webp'
        ]
    },
    'cardan-tete-de-cardan': {
        title: 'Cardan & tête de cardan',
        description: 'Votre partenaire de confiance pour les transmissions. Le cardan transmet la puissance du moteur aux roues tout en accompagnant le braquage et la suspension. Pièces de la plus haute fiabilité, prêtes à l\'expédition.',
        products: ['Arbres de transmission complets (Cardans)', 'Têtes de cardan (Joints homocinétiques)', 'Soufflets de cardan'],
        images: [
            'img/products/Suspension %26 Direction/Cardan %26 tête de cardan/515.webp',
            'img/products/Suspension %26 Direction/Cardan %26 tête de cardan/56556.webp'
        ]
    },
    'triangle-suspension-roue': {
        title: 'Triangle Suspension & Roue',
        description: 'La qualité de la suspension détermine votre stabilité. Nos triangles de suspension de première monte lient avec robustesse votre châssis au moyeu de roue, garantissant des virages précis et sécurisés.',
        products: ['Triangles de suspension avant/arrière', 'Bras de contrôle', 'Biellettes de barre stabilisatrice', 'Silentblocs de suspension'],
        images: [
            'img/products/Suspension %26 Direction/triangle Suspension %26 Roue/file_000000009578722f871861d94c8ea442.webp',
            'img/products/Suspension %26 Direction/triangle Suspension %26 Roue/file_00000000f4e0722fa0d47ce1bb5f778c-1024x683.webp'
        ]
    },
    'toc-amortisseur': {
        title: 'Toc amortisseur',
        description: 'Des pièces fiables pour une tenue de route parfaite. Le toc (ou support/coupelle) d\'amortisseur réduit considérablement les vibrations et les bruits de suspension tout en apportant une meilleure adhérence et sécurité en conduite.',
        products: ['Coupelles d\'amortisseur', 'Butées tournantes', 'Supports de jambe de force', 'Kits de montage et de protection'],
        images: [
            'img/products/Suspension %26 Direction/Toc amortisseur/TOC-01.webp',
            'img/products/Suspension %26 Direction/Toc amortisseur/TOC-02.webp'
        ]
    },
    'bras-de-suspension': {
        title: 'Bras de Suspension',
        description: 'AAPT fournit depuis toujours des bras de suspension de qualité supérieure, conçus par les meilleures marques d\'équipementiers asiatiques. Profitez d\'un guidage de roue sans faille pour vos modèles MG, Hyundai, Suzuki, etc.',
        products: ['Bras de suspension et tirants', 'Rotules de suspension', 'Bagues et silentblocs de bras'],
        images: [
            'img/products/Suspension %26 Direction/Bras de Suspension/45.webp',
            'img/products/Suspension %26 Direction/Bras de Suspension/BRAS-01.webp'
        ]
    },
    'rotule-de-direction': {
        title: 'Rotule de direction',
        description: 'Des rotules de direction fiables pour une conduite méticuleusement équilibrée. Nos rotules assurent une liaison précise entre la crémaillère et les roues, garantissant ainsi une direction fluide et parfaitement réactive.',
        products: ['Rotules de direction extérieures', 'Rotules axiales (biellettes de direction)', 'Kits de réparation de direction'],
        images: [
            'img/products/Suspension %26 Direction/Rotule de direction/4554.webp',
            'img/products/Suspension %26 Direction/Rotule de direction/rotul-03.webp'
        ]
    },
    'cremaillere': {
        title: 'Crémaillère',
        description: 'Restituez la précision d\'origine avec nos crémaillères de direction 100% compatibles. Compatibilité assurée avec une large gamme de modèles asiatiques; des produits haute résistance et fiabilité face aux chocs mécaniques.',
        products: ['Crémaillères de direction assistée (hydraulique/électrique)', 'Crémaillères mécaniques', 'Soufflets de direction'],
        images: [
            'img/products/Suspension %26 Direction/Crémaillère/cremaillere-01.webp',
            'img/products/Suspension %26 Direction/Crémaillère/cremaillere-02.webp'
        ]
    },

    // EMBRAYAGE & BOÎTE DE VITESSE
    'kit-embrayage': {
        title: 'Kit Embrayage',
        description: 'Transmettez la puissance de votre moteur tout en douceur. Nos kits d\'embrayage complets assurent la performance et la longévité de votre bloc propulseur pour un passage de vitesses incomparable.',
        products: ['Kits d\'embrayage complets (disque, plateau, butée)', 'Kits d\'embrayage avec volant moteur bi-masse'],
        images: [
            'img/products/Embrayage %26 boite de vitesse/Kit Embrayage/4465.webp',
            'img/products/Embrayage %26 boite de vitesse/Kit Embrayage/47.webp'
        ]
    },
    'disque-embrayage': {
        title: 'Disque Embrayage',
        description: 'La pièce centrale de votre transmission, responsable de l\'accolade entre votre volant moteur et la boîte. Des matériaux de friction excellents garantissant l\'absence de patinage et une fiabilité continue.',
        products: ['Disques d\'embrayage rigides', 'Disques d\'embrayage amortis', 'Kits de garniture de friction'],
        images: [
            'img/products/Embrayage %26 boite de vitesse/Disque Embrayage/disque-E-01.webp',
            'img/products/Embrayage %26 boite de vitesse/Disque Embrayage/disque-E-02.webp'
        ]
    },
    'plateau-dembrayage': {
        title: 'Plateau d\'embrayage',
        description: 'Performance et résistance pour votre véhicule. Le mécanisme presseur de nos plateaux d\'embrayage vous garantit une pression ferme et régulière sur le disque, supprimant les secousses au démarrage.',
        products: ['Mécanismes d\'embrayage (plateaux de pression)', 'Ressorts à diaphragme', 'Composants de plateau'],
        images: [
            'img/products/Embrayage %26 boite de vitesse/Plateau d’embrayage/47_1.webp',
            'img/products/Embrayage %26 boite de vitesse/Plateau d’embrayage/4949.webp'
        ]
    },
    'emetteur-dembrayage': {
        title: 'Emetteur d\'embrayage',
        description: 'Assurez une commande hydraulique d\'embrayage souple et réactive. Nos émetteurs convertissent sans aucune fuite la pression de votre pédale en commande hydraulique, prévenant la dureté ou la mollesse excessive de la pédale.',
        products: ['Cylindres émetteurs d\'embrayage', 'Kits de réparation cylindre émetteur', 'Réservoirs de fluide hydraulique'],
        images: [
            'img/products/Embrayage %26 boite de vitesse/Emetteur d’embrayage/emet-emb-01-1024x614.webp',
            'img/products/Embrayage %26 boite de vitesse/Emetteur d’embrayage/emet-emb-02.webp'
        ]
    },
    'recepteur-dembrayage': {
        title: 'Récepteur d\'embrayage',
        description: 'Le complément indispensable de l\'émetteur. Il déploie la fourchette pour libérer l\'embrayage lors du passage de rapport. Des matériaux de haute qualité pour une étanchéité absolue et durable.',
        products: ['Cylindres récepteurs d\'embrayage', 'Récepteurs concentriques (Butées hydrauliques)'],
        images: [
            'img/products/Embrayage %26 boite de vitesse/Récepteur d’embrayage/recepteur-01.webp',
            'img/products/Embrayage %26 boite de vitesse/Récepteur d’embrayage/recepteur-02.webp'
        ]
    },
    'cable-de-vitesse-et-dembrayage': {
        title: 'Câble de vitesse et d\'embrayage',
        description: 'Câbles de haute résistance, garantissant souplesse et précision de vie pour les boîtes de vitesses manuelles et la commande d\'embrayage par tirage profilé.',
        products: ['Câbles d\'embrayage', 'Câbles de sélection de vitesse', 'Mécanismes de passage de vitesse par câble', 'Gaines de tringlerie'],
        images: [
            'img/products/Embrayage %26 boite de vitesse/Cable de vitesse et d’embrayage/c.embrayage-1024x683.webp',
            'img/products/Embrayage %26 boite de vitesse/Cable de vitesse et d’embrayage/c.vitesse-1024x1024.webp'
        ]
    },
    'butee-embrayage': {
        title: 'Butée d\'embrayage',
        description: 'Pièce rotative qui appuie silencieusement sur les ressorts du diaphragme pour débrayer. Si de légers sifflements apparaissent, il est temps de la changer! Des butées robustes et prélubrifiées chez AAPT.',
        products: ['Butées d\'embrayage mécaniques', 'Butées d\'embrayage hydrauliques (CSC)', 'Fourchettes de débrayage'],
        images: [
            'img/products/Embrayage %26 boite de vitesse/Buté d’embrayage/butee-02.webp',
            'img/products/Embrayage %26 boite de vitesse/Buté d’embrayage/butee-emb.webp'
        ]
    },
    'volant-moteur': {
        title: 'Volant moteur',
        description: 'La qualité et la performance au cœur de votre moteur. Soigneusement sélectionné pour assurer une transmission fluide de la puissance, réduire les vibrations et optimiser la stabilité du ralenti du moteur.',
        products: ['Volants moteur bi-masse (DMF)', 'Volants moteur rigides (SMF)', 'Boulons de fixation de volant moteur'],
        images: [
            'img/products/Embrayage %26 boite de vitesse/Volant moteur/v.moteur-01.webp',
            'img/products/Embrayage %26 boite de vitesse/Volant moteur/v.moteur-020.webp'
        ]
    },

    // SYSTÈME DE FILTRATION
    'filtre-a-air': {
        title: 'Filtre à air',
        description: 'Assurez la performance et la longévité de votre moteur en empêchant la poussière et les particules d\'entrer dans le système d\'admission. Nos filtres à air de qualité OEM offrent une combustion toujours propre.',
        products: ['Filtres à air secs (panneau / cylindrique)', 'Filtres d\'admission directe (haute performance)', 'Boîtiers et conduits d\'air'],
        images: [
            'img/products/Système de filtration/Filtre a air/f.air-01.webp',
            'img/products/Système de filtration/Filtre a air/f.air_.webp'
        ]
    },
    'filtre-a-huile': {
        title: 'Filtre à huile',
        description: 'Le filtre à huile élimine les impuretés et limaille de fer pour prolonger la durée de vie de votre moteur. Des filtres dotés d\'excellents médias de filtration et d\'une valve by-pass précise, adaptés aux modèles MG, Hyundai, Chery, etc.',
        products: ['Filtres à huile à visser (Spin-on)', 'Éléments filtrants (Cartouches écologiques)', 'Joints et bouchons de vidange'],
        images: [
            'img/products/Système de filtration/Filtre a huile/f.huile-01.webp',
            'img/products/Système de filtration/Filtre a huile/f.huile_-1024x768.webp'
        ]
    },
    'filtre-a-carburant': {
        title: 'Filtre à carburant',
        description: 'Protégez votre système d\'injection (pompe, injecteurs) contre la saleté et l\'humidité de votre réservoir. Des modèles haute capacité certifiés pour conserver une pression de carburant constante.',
        products: ['Filtres à essence', 'Filtres à gasoil (avec décanteur d\'eau)', 'Filtres en ligne', 'Cartouches filtrantes internes'],
        images: [
            'img/products/Système de filtration/Filtre a carburan/f.essence-01.webp',
            'img/products/Système de filtration/Filtre a carburan/f.essence.webp'
        ]
    },
    'filtre-habitacle': {
        title: 'Filtre Habitacle',
        description: 'Respirer sainement dans votre véhicule. Un filtre habitacle AAPT réduit efficacement la poussière, le pollen et les allergènes, préservant la santé des passagers et le fonctionnement optimal de votre climatisation.',
        products: ['Filtres d\'habitacle à pollen (simples)', 'Filtres d\'habitacle au charbon actif', 'Traitements antibactériens et anti-odeurs'],
        images: [
            'img/products/Système de filtration/Filtre Habitacle/f.habitacle.webp'
        ]
    }
};
