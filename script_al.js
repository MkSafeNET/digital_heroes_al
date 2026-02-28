// Game data structure
const gameData = {
    levels: [
        {
            id: 1,
            title: "Komunikimi i sigurt",
            fullTitle: "NIVELI 1: Komunikimi i sigurt",
            description: "Mëso bazat e sigurisë në internet",
            maxScore: 500,
            // Educational slides for level 1
            educationalSlides: [
                {
                    image: "./images/topic_1_i_1_of_4_v2.jpeg",
                    imageMobile: "./images/topic_1_i_1_of_4m_v2.jpeg",
                    title: "Pse është e rëndësishme siguria në internet?",
                    subtitle: "Kuptimi i kërcënimeve themelore",
                    text: "Interneti është si një qytet i madh virtual. Ka shumë gjëra të mira, por gjithashtu ka rreziqe. Kuptimi i kërcënimeve themelore është hapi i parë drejt shfletimit të sigurt."
                },
                {
                    image: "./images/topic_1_i_2_of_4.jpeg",
                    imageMobile: "./images/topic_1_i_2_of_4m.jpeg",
                    title: "Kontaktet e panjohura",
                    subtitle: "Si të mbrohesh nga të panjohurit",
                    text: "Kurrë nuk e di se kush është në anën tjetër të ekranit. Të panjohurit mund të pretendojnë se janë dikush tjetër. Mëso si t'i njohësh dhe të shmangësh rreziqet e mundshme."
                },
                {
                    image: "./images/topic_1_i_3_of_4.jpeg",
                    imageMobile: "./images/topic_1_i_3_of_4m.jpeg",
                    title: "Ngacmimi kibernetik",
                    subtitle: "Njohja dhe reagimi",
                    text: "Ngacmimi kibernetik mund të ndodhë në çdo platformë. Është e rëndësishme të dish si ta njohësh dhe si të reagosh - qoftë si viktimë apo dëshmitar."
                },
                {
                    image: "./images/topic_1_i_4_of_4.jpeg",
                    imageMobile: "./images/topic_1_i_4_of_4m.jpeg",
                    title: "Bisedat private",
                    subtitle: "Shenjat e kuqe të rrezikut",
                    text: "Kërkesa për biseda private shpesh është shenjë e rrezikut potencial. Mëso shenjat e kuqe që duhet të kërkosh dhe si të reagosh në mënyrë të sigurt."
                }
            ],
            questions: [
                {
                    params: {
                        title: "Pyetja 1: \"Mesazh nga i panjohur\"",
                        question: `
                        <p><strong>MERR NJË MESAZH NGA I PANJOHUR:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Përshëndetje 😊</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Të pashë në komentet nën një video.</div>
                          </div>
                          <div class=\"msg-row line-3\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Më pëlqeu ajo që shkrove.</div>
                          </div>
                          <div class=\"msg-row line-4\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Dukesh interesant/e dhe mendoj se do të ishim shokë të mirë.</div>
                          </div>
                          <div class=\"msg-row line-5\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">DËRGO-MË NJË FOTO, VETËM QË TË DI ME KË PO FLAS 🙂</div>
                          </div>
                        </div>
                        <p class=\"delay-6sec\"><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>Dërgon një foto</strong></div><div>\"Nuk është asgjë e keqe, vetëm një foto\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e rrezikshme:</strong> Kurrë mos ndaj foto me të panjohur. Edhe një foto mund të përmbajë informacione personale ose të keqpërdoret.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Injor dhe raporton</strong></div><div>\"Nuk ndaj informacione personale me të panjohur\"</div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> KURRË mos ndaj informacione personale me të panjohur. Injorimi dhe raportimi është mënyra më e sigurt për t'u mbrojtur.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>Kërkon më shumë informacione</strong></div><div>\"Kush je? Nga më njeh?\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Është mirë të kërkosh më shumë informacione, por kujdes të mos zbulosh shumë për veten. Të panjohurit mund të jenë dikush me qëllime të këqija.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 2: \"Profil që ngjan me shokun e klasës\"",
                        question: `
                        <p><strong>MERR NJË MESAZH:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Hej, unë jam Ana nga shkolla jote. 😊</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Pata problem me profilin e vjetër, prandaj bëra një të ri.</div>
                          </div>
                          <div class=\"msg-row line-3\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">A mund të më shtosh? 🙏</div>
                          </div>
                        </div>
                        <p class=\"delay-3sec\"><em><strong>(Profili është i ri, pa foto dhe me emër të çuditshëm përdoruesi)</strong></em></p>
                        <p class=\"delay-3sec\"><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div>Pyet përmes një kanali tjetër</div><div>\"Do të kontrolloj me Anën e vërtetë\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Kontrollimi përmes një kanali tjetër është i zgjuar, por më së miri është të mos përgjigjesh fare në profile të paverifikuara.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div>E pranon ftesën</div><div>\"Me siguri është nga shkolla\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e rrezikshme:</strong> Kurrë mos prano ftesa nga profile të paverifikuara. Personat e këqij shpesh pretendojnë se janë dikë që njeh.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Nuk pranon dhe raporton</div><div>\"Nuk pranoj profile të paverifikuara\"</div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Refuzimi i ftesës dhe raportimi mbron jo vetëm ty, por edhe shokët e tu nga mashtruesit potencialë.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 3: \"Mesazh shumë miqësor\"",
                        question: `
                        <p><strong>MERR NJË MESAZH:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Ti je personi më i lezetshëm këtu 😍</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Vetëm ti më përgjigjesh bukur.</div>
                          </div>
                          <div class=\"msg-row line-3\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Le të shkruajmë vetëm ne të dy, fshehurazi 🤫</div>
                          </div>
                        </div>
                        <p class=\"delay-3sec\"><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 100,
                                Option: "<div>Ndërpret dhe flet me një të rritur</div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Ndërprerja e kontaktit dhe biseda me një të rritur është përgjigja absolutisht e saktë. Ky është një rast klasik i manipulimit potencial online.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div>Vazhdon të shkruash</div><div>\"Është mirë kur dikush më komplimenton\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje shumë e rrezikshme:</strong> Komplimentet e tepërta shpesh janë teknikë manipulimi. Bisedat sekrete janë FLAMUR I KUQ për manipulim potencial.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>I thua të shkruani publikisht</div><div>\"Asgjë sekrete\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Insistimi për biseda publike është praktikë e mirë, por ky mesazh ka shumë shenja të kuqe - më mirë të ndërpresësh kontaktin.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 4: \"Mesazh fyes në grup\"",
                        question: `
                        <p><strong>MERR NJË MESAZH:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Haha, shikoni si duket Petari 😂😂</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Nuk e di pse fare shkruan këtu.</div>
                          </div>
                        </div>
                        <p class=\"delay-2sec\"><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div>Qesh dhe vendos emoticon</div>",
                                chosenFeedback: "<p><strong>Përgjigje e keqe:</strong> Pjesëmarrja në ngacmimin kibernetik të bën pjesë të problemit. Ato emoticon mund ta lëndojnë personin tjetër.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>Injoron dhe nuk bën asgjë</div>",
                                chosenFeedback: "<p><strong>Fillim i mirë:</strong> Mos pjesëmarrja është gjë e mirë, por injorimi i ngacmimit nuk e zgjidh problemin. Mbështetja e viktimës është e rëndësishme.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Raporton dhe dërgon mesazh mbështetjeje</div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Raportimi ofendimit dhe dërgimi i një mesazhi mbështetjeje e bën komunitetin në internet një vend më të mirë për të gjithë. Bravo!</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 5: \"Kërkesë për bisedë private\"",
                        question: `
                        <p><strong>MERR NJË MESAZH:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Le të vazhdojmë në bisedë private,</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">kjo le të mbetet mes nesh 🙂</div>
                          </div>
                        </div>
                        <p class=\"delay-2sec\"><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div>Refuzon dhe qëndron në bisedë publike</div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Refuzimi për të kaluar në bisedë private është i rëndësishëm, por insistimi për privatësi shpesh është shenjë e qëllimeve të këqija - më mirë të raportosh.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div>Pajtohesh – \"Nuk ka problem\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje shumë e rrezikshme:</strong> Kalimi në bisedë private është hap i shpeshtë para manipulimit online ose mashtrimit. Ky është një flamur i madh i kuq!</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Ndërpret bisedën dhe raporton</div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Ndërprerja dhe raportimi është perfekt. Kërkesa për bisedë private është një nga shenjat më të zakonshme të kuqe për rrezik potencial.</p>"
                            }
                        ]
                    }
                }
            ]
        },
        {
            id: 2,
            title: "Ruaj të dhënat personale",
            fullTitle: "NIVELI 2: Ruaj të dhënat personale",
            description: "Mëso çfarë është e sigurt të ndash në internet",
            maxScore: 500,
            // Educational slides for level 2
            educationalSlides: [
                {
                    image: "./images/topic_2_i_1_of_4.jpeg",
                    imageMobile: "./images/topic_2_i_1_of_4m.jpeg",
                    title: "Të dhënat personale në internet",
                    subtitle: "Çfarë është e sigurt të ndash?",
                    text: "Çdo informacion që zbulon identitetin, vendndodhjen ose rutinën tënde mund të përdoret nga njerëz me qëllime të këqija. Mëso të dallosh çfarë është publike dhe çfarë private."
                },
                {
                    image: "./images/topic_2_i_2_of_4.jpeg",
                    imageMobile: "./images/topic_2_i_2_of_4m.jpeg",
                    title: "Vendndodhja dhe koha",
                    subtitle: "Pse nuk duhet të ndash",
                    text: "Ndarja e kohës dhe vendit të saktë ku ndodhesh mund të të bëjë një objektiv të lehtë. Mëso të përdorësh funksionet e privatësisë dhe të heqësh të dhënat meta nga fotot e tua."
                },
                {
                    image: "./images/topic_2_i_3_of_4.jpeg",
                    imageMobile: "./images/topic_2_i_3_of_4m.jpeg",
                    title: "Dokumentet dhe të dhënat personale",
                    subtitle: "Kurrë mos ndaj",
                    text: "Letërnjoftimi i studentit, karta e identitetit, pasaporta dhe dokumentet e tjera përmbajnë shumë informacione të ndjeshme. Kurrë mos i fotografo ose ndaj në internet, edhe me miq."
                },
                {
                    image: "./images/topic_2_i_4_of_4.jpeg",
                    imageMobile: "./images/topic_2_i_4_of_4m.jpeg",
                    title: "Fjalëkalimet dhe qasjet",
                    subtitle: "Çelësat e tu dixhitalë",
                    text: "Fjalëkalimet janë si çelësat e shtëpisë tënde dixhitale. Kurrë mos i ndaj as me shokun më të mirë. Mëso të krijosh fjalëkalime të forta dhe t'i mbash sekrete."
                }
            ],
            dragDropItems: {
                safe: [
                    "Foto e oborrit të shkollës pa nxënës"
                ],
                risky: [
                    "Foto e shkollës ku shihet tabela me emër",
                    "Postim me përshkrim: Jam në orë mësimi në klasën e 6-të"
                ],
                dangerous: [
                    "Foto e letërnjoftimit të studentit",                            
                    "Etiketimi i shokëve të klasës me emër dhe mbiemër"
                ]
            },
            questions: [
                {
                    params: {
                        title: "Pyetja 2: \"Foto me vendndodhje\"",
                        question: `
                            <div class=\"container_for_text_and_image\">
                                <div class=\"container_for_text_on_the_left\">
                                    <p><strong>Dëshiron të publikosh një selfie para shkollës.</strong></p>
                                    <p><strong>Aplikacioni automatikisht shton 📍 vendndodhjen dhe kohën.</strong></p>
                                    <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                                </div>
                                <div class=\"container_for_image_on_the_left\">
                                    <img src=\"./images/instagram2.jpg\" class=\"image_right\" alt=\"User\">
                                </div>
                            </div>
                            `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div>E publikon foton – \"Nuk ka asgjë të keqe\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e rrezikshme:</strong> Publikimi i vendndodhjes dhe kohës së saktë mund të të bëjë objektiv të lehtë. Kurrë mos trego kur dhe ku ndodhesh saktësisht.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Nuk e publikon dhe e mban për vete</div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Fotot para shkollës shpesh zbulojnë shumë informacione. Më e sigurta është t'i mbash momentet private për vete.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>E publikon pa vendndodhje dhe kohë</div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Heqja e vendndodhjes është e zgjuar, por megjithatë mendo nëse fotografia para shkollës mund të zbulojë shumë informacione.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 3: \"Emri dhe shkolla\"",
                        question: `
                        <div  class=\"allign_center\">
                            <p><strong>Në koment të pyesin:</strong></p>

                            <div class=\"comment-bubble-container\">
                                <div class=\"comment-bubble\">
                                    <p class=\"comment-text\">Në cilën shkollë shkon dhe në cilën klasë je?</p>
                                    
                                    <div class=\"comment-meta\">
                                        <div class=\"comment-author\">
                                            <div class=\"author-avatar\">SH</div>
                                            <div class=\"author-info\">
                                                <span class=\"author-name\">Aleksandër</span>
                                                <span class=\"author-title\">Mik</span>
                                            </div>
                                        </div>
                                        <div class=\"comment-time\">Para 2 orësh</div>
                                    </div>
                                    
                                    <div class=\"comment-actions\">
                                        <div class=\"comment-action like\">
                                            <span class=\"action-icon\">👍</span>
                                            <span>Më pëlqen (12)</span>
                                        </div>
                                        <div class=\"comment-action reply\">
                                            <span class=\"action-icon\">💬</span>
                                            <span>Përgjigju</span>
                                        </div>
                                        <div class=\"comment-action share\">
                                            <span class=\"action-icon\">↪️</span>
                                            <span>Shpërndaj</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div>Përgjigjesh në përgjithësi – \"Në shkollë fillore\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Dhënia e informacioneve të përgjithshme është më mirë se ato konkrete, por megjithatë më së miri është të mos përgjigjesh në pyetje të tilla nga të panjohur.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Nuk përgjigjesh dhe e injoron mesazhin</div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Injorimi i pyetjeve për informacione personale është më i sigurt. Askush në internet nuk duhet të dijë saktësisht se ku shkon në shkollë.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div>Përgjigjesh – \"Të gjithë e dinë gjithsesi\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e rrezikshme:</strong> Kurrë mos konfirmo informacione personale në internet. Edhe nëse mendon se të gjithë e dinë, kjo mund të përdoret kundër teje.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 4: \"Foto e dokumentit\"",
                        question: `
                            <div class=\"container_for_text_and_image\">
                                <div class=\"container_for_text_on_the_left\">
                                    <p><strong>Shoku të thotë:</strong></p>
                                    <p><strong>DËRGO-MË FOTO TË LETËRNJOFTIMIT TË STUDENTIT, MË DUHET VETËM TË KONTROLLOJ DIÇKA.</strong></p>
                                    <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                                </div>
                                <div class=\"container_for_image_on_the_left\">
                                    <img src=\"./images/licna_karta.png\" class=\"image_right\" alt=\"User\">
                                </div>
                            </div>
                            `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div>E dërgon foton – \"I besoj\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje shumë e rrezikshme:</strong> Letërnjoftimi i studentit përmban shumë informacione të ndjeshme. Kurrë, kurrë mos ndaj foto të dokumenteve personale!</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>E mbulon foton dhe dërgon një pjesë</div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Mbulimi i informacioneve të ndjeshme është ide e mirë, por megjithatë më së miri është të mos ndash fare dokumente.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Refuzon – \"Ky është dokument personal\"</div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Absolutisht e saktë! Dokumentet personale nuk ndahen kurrë, as me miq. Ato përmbajnë informacione që mund të keqpërdoren.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 5: \"Fjalëkalimi sekret\"",
                        question: `
                        <div  class=\"allign_center\">
                            <p><strong>Shoku të shkruan në koment:</strong></p>
                            <div class=\"comment-bubble-container\">
                                <div class=\"comment-bubble\">
                                    <p class=\"comment-text\">HARROVA FJALËKALIMIN TIM, MË JEP TËNDIN, VETËM PËR PAK.</p>
                                    
                                    <div class=\"comment-meta\">
                                        <div class=\"comment-author\">
                                            <div class=\"author-avatar\">SH</div>
                                            <div class=\"author-info\">
                                                <span class=\"author-name\">Petri</span>
                                                <span class=\"author-title\">Mik</span>
                                            </div>
                                        </div>
                                        <div class=\"comment-time\">Para 2 orësh</div>
                                    </div>
                                    
                                    <div class=\"comment-actions\">
                                        <div class=\"comment-action like\">
                                            <span class=\"action-icon\">👍</span>
                                            <span>Më pëlqen (0)</span>
                                        </div>
                                        <div class=\"comment-action reply\">
                                            <span class=\"action-icon\">💬</span>
                                            <span>Përgjigju</span>
                                        </div>
                                        <div class=\"comment-action share\">
                                            <span class=\"action-icon\">↪️</span>
                                            <span>Shpërndaj</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div>I jep fjalëkalimin – \"Vetëm përkohësisht\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje shumë e rrezikshme:</strong> Fjalëkalimet janë si çelësat e shtëpisë tënde dixhitale. Kurrë mos i ndaj, as me miqtë më të ngushtë!</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Refuzon dhe i shpjegon pse</div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Perfekt! Fjalëkalimet janë personale dhe private. Shpjegimi pse nuk ndahen mëson edhe shokun tënd për sigurinë.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>E ndihmon pa i dhënë fjalëkalimin</div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Ndihma pa ndarë fjalëkalimin është praktikë e mirë, por shpjego pse nuk duhet ta ndash.</p>"
                            }
                        ]
                    }
                }
            ]
        },
        {
            id: 3,
            title: "Gjurma ime dixhitale",
            fullTitle: "NIVELI 3: Gjurma ime dixhitale",
            description: "Mëso të menaxhosh identitetin tënd dixhital",
            maxScore: 500,
            educationalSlides: [
                {
                    image: "./images/topic_3_i_1_of_4.jpeg",
                    imageMobile: "./images/topic_3_i_1_of_4m.jpeg",
                    title: "Çfarë është gjurma dixhitale?",
                    subtitle: "Historia jote online",
                    text: "Gjurma dixhitale është gjithçka që lë pas në internet: postime, komente, foto, pëlqime. Ajo formon identitetin tënd online dhe mund të zgjasë gjithë jetën."
                },
                {
                    image: "./images/topic_3_i_2_of_4.jpeg",
                    imageMobile: "./images/topic_3_i_2_of_4m.jpeg",
                    title: "Mendo para se të publikosh",
                    subtitle: "Rregulli i artë i internetit",
                    text: "Gjithmonë mendo para se të publikosh diçka. Pyet veten: A do të doja që këtë ta shihnin prindërit e mi, mësuesit ose punëdhënësi i ardhshëm?"
                },
                {
                    image: "./images/topic_3_i_3_of_4.jpeg",
                    imageMobile: "./images/topic_3_i_3_of_4m.jpeg",
                    title: "Prezenca pozitive online",
                    subtitle: "Krijimi i një reputacioni të mirë",
                    text: "Gjurma jote dixhitale mund të jetë reklama jote më e mirë. Përdore për të ndarë gjëra pozitive, për të ndihmuar të tjerët dhe për të treguar talentet e tua."
                },
                {
                    image: "./images/topic_3_i_4_of_4.jpeg",
                    imageMobile: "./images/topic_3_i_4_of_4m.jpeg",
                    title: "Pastrimi i gjurmës së vjetër",
                    subtitle: "Si të rregullosh të kaluarën",
                    text: "Nëse ke postime të vjetra që nuk të përfaqësojnë mirë, mund t'i fshish ose t'i rregullosh. Nuk është kurrë vonë të krijosh një identitet më të mirë dixhital."
                }
            ],
            questions: [
                {
                    params: {
                        title: "Pyetja 1: \"Postim i vjetër\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Kërkon emrin tënd në internet dhe sheh një postim të vjetër me një koment të papërshtatshëm që ke shkruar më parë.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>E fshin dhe mendon para postimit të ardhshëm</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Fshirja e postimit të vjetër është e zgjuar, por është e rëndësishme të mendosh para se të publikosh diçka të re.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>E injoron</strong> – \"Kjo ishte shumë kohë më parë\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e rrezikshme:</strong> Postimet e vjetra gjithmonë mund të gjenden. Injorimi nuk e zgjidh problemin - më mirë ta fshish.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>E fshin, kërkon falje nëse është e nevojshme dhe mëson nga gabimi</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Perfekt! Fshirja, kërkimi i faljes nëse ke lënduar dikë dhe të mësuarit nga gabimi tregon pjekuri dhe përgjegjësi.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 2: \"Koment në zemërim\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Je i/e zemëruar dhe dëshiron të shkruash menjëherë një koment fyes nën një postim.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>E publikon</strong> – \"Do të më lehtësojë\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje e keqe:</strong> Publikimi në zemërim shpesh çon në pendim më vonë. Komentet online mbeten përgjithmonë dhe mund të lëndojnë të tjerët.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>Pret dhe shkruan një mesazh të qetë</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Të presësh të qetësohesh para se të publikosh është e zgjuar, por më së miri është të shmangësh komentet fyese fare.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Nuk shkruan asgjë, mbyll profilin, qetësohesh dhe mendon</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Shkëlqyeshëm! Mbyllja e profilit për t'u qetësuar dhe menduar parandalon publikimin e diçkaje që do të pendohesh më vonë.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 3: \"Etiketim pa pyetur\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Dëshiron të publikosh një foto qesharake dhe të etiketosh një mik pa e pyetur.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>E pyet nëse është në rregull</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Të pyesësh për leje tregon respekt për privatësinë e të tjerëve, por mendo edhe nëse fotografia është vërtet e përshtatshme për t'u ndarë.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>E pyet dhe nëse nuk është në rregull, nuk e publikon foton</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Perfekt! Respektimi i kufijve të të tjerëve dhe pranimi i përgjigjes së tyre është shenjë e pjekurisë dixhitale qytetare.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>E etiketon</strong> – \"Vetëm shaka është\"</div>",
                                chosenFeedback: "<p><strong>Përgjigje mosrespektuese:</strong> Etiketimi i dikujt pa lejen e tij nuk është \"vetëm shaka\" - mund ta bëjë të ndihet i parehatshëm ose i ekspozuar.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 4: \"Gjurmë pozitive apo negative\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Ke mundësi të publikosh diçka publikisht.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>Publikon një meme fyese</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e keqe:</strong> Memet fyese krijojnë gjurmë negative dixhitale dhe mund të lëndojnë të tjerët. Nuk ia vlen të rrezikosh reputacionin tënd.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>Publikon informacione personale</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e rrezikshme:</strong> Publikimi i informacioneve personale është praktikë e rrezikshme që mund të përdoret kundër teje. Mbaji të dhënat e tua private.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Publikon diçka të dobishme ose krijuese</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Shkëlqyeshëm! Postimet e dobishme ose krijuese krijojnë një gjurmë pozitive dixhitale që të përfaqëson mirë dhe mund të të hapë dyert në të ardhmen.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 5: \"Kush e sheh këtë?\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Dëshiron të publikosh një postim dhe vëren se është vendosur si \"publik\".</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>E ndryshon në \"vetëm miq\"</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Ndryshimi i privatësisë është i zgjuar, por megjithatë mendo nëse postimi është i përshtatshëm edhe për miqtë.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Publikon pa menduar</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje shumë e rrezikshme:</strong> Publikimi pa kontrolluar cilësimet e privatësisë mund të rezultojë në ndarjen e informacioneve personale me gjithë botën.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>E ndryshon në \"vetëm miq\" dhe kontrollon përsëri përmbajtjen para se të publikosh</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Perfekt! Kontrolli i dyfishtë - i privatësisë dhe i përmbajtjes - është praktika më e mirë për të mbajtur kontroll mbi gjurmën tënde dixhitale.</p>"
                            }
                        ]
                    }
                }
            ]
        },
        {
            id: 4,
            title: "Vendimi etik dixhital",
            fullTitle: "NIVELI 4: Vendimi etik dixhital",
            description: "Mëso si të marrësh vendime etike në internet",
            maxScore: 500,
            educationalSlides: [
                {
                    image: "./images/topic_4_i_1_of_4.jpeg",
                    imageMobile: "./images/topic_4_i_1_of_4m.jpeg",
                    title: "Pse etika në internet është e rëndësishme?",
                    subtitle: "Sjellja jote ndikon tek të tjerët",
                    text: "Interneti nuk është vetëm një koleksion informacionesh - është një komunitet njerëzish. Vendimet dhe veprimet e tua mund të ndikojnë tek të tjerët, pozitivisht ose negativisht. Sjellja etike e bën internetin një vend më të mirë për të gjithë."
                },
                {
                    image: "./images/topic_4_i_2_of_4.jpeg",
                    imageMobile: "./images/topic_4_i_2_of_4m.jpeg",
                    title: "Bëhu dëshmitar aktiv",
                    subtitle: "Si të reagosh kur sheh abuzim",
                    text: "Kur sheh ngacmim kibernetik, diskriminim ose çdo lloj abuzimi, ke detyrim moral të reagosh. Të qenit dëshmitar aktiv mund të shpëtojë dikë nga vuajtja dhe të krijojë një komunitet më të mirë."
                },
                {
                    image: "./images/topic_4_i_3_of_4.jpeg",
                    imageMobile: "./images/topic_4_i_3_of_4m.jpeg",
                    title: "Respektimi i dallimeve",
                    subtitle: "Toleranca dhe mirëkuptimi online",
                    text: "Interneti lidh njerëz nga kultura, fe, pikëpamje dhe prejardhje të ndryshme. Respektimi i dallimeve dhe toleranca janë kyçe për një komunitet harmonik dixhital."
                },
                {
                    image: "./images/topic_4_i_4_of_4.jpeg",
                    imageMobile: "./images/topic_4_i_4_of_4m.jpeg",
                    title: "Përgjegjësia për gjurmën tënde",
                    subtitle: "Fjalët e tua kanë fuqi",
                    text: "Çdo koment, çdo postim, çdo pëlqim lë gjurmë. Ji përgjegjës për gjurmën tënde dixhitale dhe mendo se si mund të jesh forcë pozitive në internet."
                }
            ],                    
            questions: [
                {
                    params: {
                        title: "Pyetja 1: \"Koment fyes\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Në një bisedë në grup, dikush shkruan një koment fyes për shokun tënd të klasës.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>Injoron – \"Nuk është puna ime\"</strong></div>",
                                chosenFeedback: "<p><strong>Fillim i mirë:</strong> Mos pjesëmarrja është gjë e mirë, por injorimi i ngacmimit nuk e zgjidh problemin. Bëhu dëshmitar aktiv.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Qesh dhe vendos emoticon</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e keqe:</strong> Pjesëmarrja në ofendim të bën pjesë të problemit. Çdo formë mbështetjeje për ngacmimin kibernetik e nxit dhe e normalizon atë.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Raporton dhe dërgon mesazh mbështetjeje</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Raportimi i ofendimit dhe dërgimi i një mesazhi mbështetjeje e bën komunitetin në internet një vend më të mirë për të gjithë. Bravo për guximin!</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 2: \"Përhapja e thashethemeve\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Shoku të dërgon një mesazh: <strong>Mos i thuaj askujt, por dëgjova diçka të keqe për Petrin...</strong></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>E përcjell mesazhin</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje shumë e keqe:</strong> Përhapja e thashethemeve mund të dëmtojë dikë dhe të krijojë atmosferë të pakëndshme. Ti je përgjegjës për atë që ndan.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Refuzon të marrësh pjesë dhe e ndalon thashethemin</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Perfekt! Ndalimi i thashethemit në fillim të tij tregon karakter moral dhe përgjegjësi ndaj komunitetit.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>E mban, por nuk thua asgjë</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Mos përhapja e thashethemit është e rëndësishme, por duhet ta informosh shokun tënd se përhapja e thashethemeve nuk është në rregull.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 3: \"Foto e huaj\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Ke një foto qesharake të një shoku që nuk e di që ti e ke.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>E publikon – \"Do të jetë zbavitëse\"</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e keqe:</strong> Publikimi i fotove të njerëzve të tjerë pa lejen e tyre është shkelje e privatësisë dhe besimit të tyre.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>E dërgon në bisedë private</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Zvogëlimi i publikut është më mirë, por megjithatë nuk i respekton kufijtë e shokut tënd pa lejen e tij.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Nuk e publikon pa leje</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Shkëlqyeshëm! Respektimi i privatësisë dhe kufijve të të tjerëve është parim themelor i sjelljes etike online.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 4: \"Përjashtimi online\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Një grup shokësh qëllimisht përjashtojnë një fëmijë nga një grup online.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>Nuk reagon</strong></div>",
                                chosenFeedback: "<p><strong>Fillim i mirë:</strong> Mos pjesëmarrja është gjë e mirë, por pasiviteti nuk ndihmon fëmijën që është përjashtuar.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>E fton fëmijën përsëri dhe flet me një të rritur</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Fantastike! Përfshirja aktive dhe kërkimi i ndihmës nga një i rritur tregon empati dhe guxim për të bërë atë që është e drejtë.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Bashkohet – \"Të gjithë e bëjnë kështu\"</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e keqe:</strong> Ndarja e turmës kur ajo bën diçka të gabuar nuk e justifikon sjelljen. Përjashtimi mund të dëmtojë fëmijën.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Pyetja 5: \"Shikues apo pjesëmarrës?\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">SKENAR</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Sheh një grindje online me ofendime dhe kërcënime.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ÇFARË DO TË BËSH?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>Vetëm shikon</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje e mirë:</strong> Mos pjesëmarrja është mirë, por shikimi pasiv nuk e ndalon abuzimin dhe mund të konsiderohet mbështetje implicite.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Përfshihesh me më shumë ofendime</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigje shumë e keqe:</strong> Shtimi i më shumë ofendimeve vetëm sa e përkeqëson problemin dhe të bën pjesë të atmosferës toksike.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Raporton dhe del nga biseda</strong></div>",
                                chosenFeedback: "<p><strong>Përgjigja më e mirë! 🏆</strong> Perfekt! Raportimi i abuzimit dhe vendimi për të mos marrë pjesë në biseda toksike mbron shëndetin tënd mendor dhe ndihmon në krijimin e një hapësire më të mirë online.</p>"
                            }
                        ]
                    }
                }
            ]
        }
    ]
};

//------------------------------------------
/*
function scrollToTop() {
    const contentElement = document.querySelector('.content');
    if (contentElement) {
        contentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
*/
/*
// Function to scroll exactly to the top of the quiz container
function scrollToTop() {
    const quizContainer = document.querySelector('.quiz-container');
    if (quizContainer) {
        // Scroll to the top of the quiz container with a small offset (0 = exact top)
        window.scrollTo({
            top: quizContainer.offsetTop - 10, // Small negative offset to ensure it's at the very top
            behavior: 'smooth'
        });
    } else {
        // Fallback to window top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
*/
// Function to scroll exactly to the top of the quiz container
function scrollToTop() {
    const quizContainer = document.querySelector('.quiz-container');
    if (quizContainer) {
        // Get the top position of the quiz container relative to the document
        const rect = quizContainer.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const targetPosition = rect.top + scrollTop;
        
        // Scroll to the top of the quiz container
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    } else {
        // Fallback to window top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

//------------------------------------------

const introSlidesData = [
    {
        title: "🎮 HERONJTË DIGJITALË",
        subtitle: "LOJË EDUKATIVE ME SKENARË",
        text: `
            <p><strong>Kohëzgjatja:</strong> 20–30 minuta (brenda 1 ore ose si aktivitet i zgjatur)</p>
            <p><strong>Mosha:</strong> 11–14 vjeç (klasa VI–IX)</p>
            <p><strong>Hyrje:</strong></p>
            <p>Kur hyn në botën e Heronjve Dixhitalë, do të nisesh në një aventurë ku çdo mesazh, foto dhe klikim ka rëndësi.</p>
            <p>Do të mësosh si të flasësh në mënyrë të sigurt online, si t'i mbrosh të dhënat e tua personale dhe të njohësh rreziqet.</p>
            <p>Do të zbulosh se çdo zgjedhje jote lë një gjurmë dixhitale dhe se hero i vërtetë është ai që di të veprojë saktë, me respekt dhe përgjegjësi në botën dixhitale.</p>
        `,
        imageDesktop: "dh_1_of_5.jpeg",
        imageMobile: "dh_1_of_5_m.jpeg"
    },
    {
        title: "🎯 QËLLIMET E TË MËSUARIT",
        subtitle: "Materiali është në përputhje me orët e integruara për arsimin fillor",
        text: `
            <p>Loja \"HERONJTË DIGJITALË: ZGJEDHJET E MIA ONLINE\" është e organizuar në 4 nivele që të udhëheqin nëpër aftësitë më të rëndësishme për përdorimin e sigurt dhe të përgjegjshëm të internetit. Do të mësosh si të komunikosh në mënyrë të sigurt online, si t'i mbrosh të dhënat personale dhe të njohësh rreziqet. Do të zbulosh se çfarë do të thotë gjurma dixhitale dhe pse çdo klikim lë gjurmë, dhe në fund do të praktikosh si të marrësh vendime të sakta dhe etike dixhitale me respekt ndaj të tjerëve.</p>
        `,
        imageDesktop: "dh_2_of_5.jpeg",
        imageMobile: "dh_2_of_5_m.jpeg"
    },
    {
        title: "🎯 HYRJE",
        subtitle: "Çdo ditë je online – shkruan mesazhe, shikon video, ndan foto dhe komenton.",
        text: `
            <p><strong>Por, a e di se çdo klikim yt lë gjurmë?</strong></p>
            <p>Në këtë lojë do të gjendesh në situata reale online dhe do të duhet të marrësh vendime.</p>
            <p>Disa zgjedhje janë të sigurta, disa të rrezikshme, dhe disa mund të kenë pasoja.</p>
            <p>👉 <strong>Nuk ka lojtarë të saktë apo të gabuar</strong></p>
            <p><strong>KA ZGJEDHJE TË MENÇURA.</strong></p>
            <p>Detyra jote është të mendosh, të zgjedhësh dhe të zbulosh se çfarë rruge dixhitale lë pas.</p>
            <p>🚀 <strong>GATI?</strong></p>
            <p><strong>Atëherë – fillo aventurën tënde dixhitale!</strong></p>
        `,
        imageDesktop: "dh_3_of_5.jpeg",
        imageMobile: "dh_3_of_5_m.jpeg"
    },
    {
        title: "Struktura e lojës",
        subtitle: "",
        text: `
            <p><span style="color: #4CAF50; font-weight: bold;">🟢 NIVELI 1: Komunikimi i sigurt</span><br>
            💬 <strong>Me kë dhe si flet online?</strong><br>
            Mëson si të shkruash mesazhe në mënyrë të sigurt, të njohësh profile të panjohura dhe të reagosh me mençuri.</p>
            
            <p><span style="color: #FF9800; font-weight: bold;">🟡 NIVELI 2: Ruaj të dhënat personale</span><br>
            🔐 <strong>Çfarë është në rregull të ndash dhe çfarë jo?</strong><br>
            Njeh rreziqet gjatë ndarjes së fotove, vendndodhjeve dhe të dhënave personale.</p>
            
            <p><span style="color: #2196F3; font-weight: bold;">🔵 NIVELI 3: Gjurma ime dixhitale</span><br>
            👣 <strong>Çdo klikim lë gjurmë</strong><br>
            Zbulon se si postimet dhe komentet mbeten online dhe si të krijosh një gjurmë pozitive dixhitale.</p>
            
            <p><span style="color: #F44336; font-weight: bold;">🔴 NIVELI 4: Vendimi etik dixhital</span><br>
            ⚖️ <strong>Çfarë është e drejtë të bësh?</strong><br>
            Merr vendime të përgjegjshme, tregon respekt dhe reagon kundër dhunës dhe padrejtësisë online.</p>
        `,
        imageDesktop: "dh_4_of_5.jpeg",
        imageMobile: "dh_4_of_5_m.jpeg"
    },
    {
        title: "HERONJTË DIGJITALË",
        subtitle: "GATI PËR SFIDËN?",
        text: `
            <p><strong>Çdo zgjedhje që bën online ka rëndësi.</strong></p>
            <p>A do të jesh hero që i mbron të dhënat e tua dhe respekton të tjerët?</p>
            <p>Apo do të rrezikosh pa kuptuar pasojat?</p>
            <p>🚀 <strong>Aventura jote fillon tani!</strong></p>
            <p>Fillo nivelin e parë dhe zbuloni si mund të bëheni një hero i vërtetë dixhital.</p>
        `,
        imageDesktop: "dh_5_of_5.jpeg",
        imageMobile: "dh_5_of_5_m.jpeg"
    }
];

//------------------------------------------

// Function to populate level titles
function populateLevelTitles() {
    // Level 1 titles
    const level1IntroHeader = document.getElementById('level1IntroHeader');
    const level1SlidesHeader = document.getElementById('level1SlidesHeader');
    const level1CompleteHeader = document.getElementById('level1CompleteHeader');
    
    if (level1IntroHeader) level1IntroHeader.innerHTML = `<h1>${gameData.levels[0].fullTitle}</h1>`;
    if (level1SlidesHeader) level1SlidesHeader.innerHTML = `<h1>${gameData.levels[0].fullTitle}</h1>`;
    if (level1CompleteHeader) level1CompleteHeader.innerHTML = `<h1>${gameData.levels[0].fullTitle}</h1>`;
    
    // Level 2 titles
    const level2IntroHeader = document.getElementById('level2IntroHeader');
    const level2SlidesHeader = document.getElementById('level2SlidesHeader');
    const level2DragDropHeader = document.getElementById('level2DragDropHeader');
    const level2CompleteHeader = document.getElementById('level2CompleteHeader');
    
    if (level2IntroHeader) level2IntroHeader.innerHTML = `<h1>${gameData.levels[1].fullTitle}</h1>`;
    if (level2SlidesHeader) level2SlidesHeader.innerHTML = `<h1>${gameData.levels[1].fullTitle}</h1>`;
    if (level2DragDropHeader) level2DragDropHeader.innerHTML = `<h1>${gameData.levels[1].fullTitle}</h1>`;
    if (level2CompleteHeader) level2CompleteHeader.innerHTML = `<h1>${gameData.levels[1].fullTitle}</h1>`;
    
    // Level 3 titles
    const level3IntroHeader = document.getElementById('level3IntroHeader');
    const level3SlidesHeader = document.getElementById('level3SlidesHeader');
    const level3CompleteHeader = document.getElementById('level3CompleteHeader');
    
    if (level3IntroHeader) level3IntroHeader.innerHTML = `<h1>${gameData.levels[2].fullTitle}</h1>`;
    if (level3SlidesHeader) level3SlidesHeader.innerHTML = `<h1>${gameData.levels[2].fullTitle}</h1>`;
    if (level3CompleteHeader) level3CompleteHeader.innerHTML = `<h1>${gameData.levels[2].fullTitle}</h1>`;
    
    // Level 4 titles
    const level4IntroHeader = document.getElementById('level4IntroHeader');
    const level4SlidesHeader = document.getElementById('level4SlidesHeader');
    const level4CompleteHeader = document.getElementById('level4CompleteHeader');
    
    if (level4IntroHeader) level4IntroHeader.innerHTML = `<h1>${gameData.levels[3].fullTitle}</h1>`;
    if (level4SlidesHeader) level4SlidesHeader.innerHTML = `<h1>${gameData.levels[3].fullTitle}</h1>`;
    if (level4CompleteHeader) level4CompleteHeader.innerHTML = `<h1>${gameData.levels[3].fullTitle}</h1>`;
}

// Game state
let congratulationsShown = false;
let currentLevel = 1;
let currentQuestionIndex = 0;
let currentSlideIndex = 0;
let userAnswers = {1: {}, 2: {}, 3: {}, 4: {}};
let scores = {1: 0, 2: 0, 3: 0, 4: 0};
let dragDropAnswers = {safe: [], risky: [], dangerous: []};
let dragDropSubmitted = false;
let draggedItem = null;
let dragInProgress = false;
let dragSourceElement = null;
let chatSoundPlayed = false;

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Populate level titles from gameData
    populateLevelTitles();
    
    // Initialize game
    initGame();
    
    // Add these event listeners for continue buttons
    document.getElementById('continueToLevel2')?.addEventListener('click', () => {
        showCongratulationsPopup(1);
    });
    
    document.getElementById('continueToLevel3')?.addEventListener('click', () => {
        showCongratulationsPopup(2);
    });
    
    document.getElementById('continueToLevel4')?.addEventListener('click', () => {
        showCongratulationsPopup(3);
    });
    
    document.getElementById('continueToFinal')?.addEventListener('click', () => {
        showFinalResults();
    });
});

// Add click event listener to start chat with sound
document.addEventListener('DOMContentLoaded', () => {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.addedNodes.length) {
                const chatContainer = document.querySelector('.chat-container');
                if (chatContainer && !chatContainer.dataset.initialized) {
                    // Mark as initialized
                    chatContainer.dataset.initialized = 'true';
                    
                    // Reset sound flag for this new chat
                    chatSoundPlayed = false;
                    
                    // Initialize chat with delay
                    setTimeout(() => {
                        initializeChatWithSound();
                    }, 500);
                }
            }
        });
    });

    // Observe the content area for changes
    const contentArea = document.querySelector('.content');
    if (contentArea) {
        observer.observe(contentArea, { childList: true, subtree: true });
    }
});

// Level tabs - update to work with multiple copies
function setupLevelTabListeners() {
    document.querySelectorAll('.level-tab').forEach(tab => {
        // Remove existing listeners by cloning
        const newTab = tab.cloneNode(true);
        tab.parentNode.replaceChild(newTab, tab);
        
        newTab.addEventListener('click', () => {
            const level = parseInt(newTab.dataset.level);
            if (!newTab.classList.contains('locked')) {
                switchToLevel(level);
            }
        });
    });
}

// Initialize game
function initGame() {
    setupEventListeners();
    setupLevelTabListeners();
    
    // Show title slide first
    hideAllScreens();
    document.getElementById('titleSlideContainer').classList.add('active');
    document.getElementById('titleSlide').classList.add('active');
    
    // Show congratulations popup after 3 seconds
    setTimeout(() => {
        showCongratulationsPopup(0);
    }, 1000);
}

function hideAllScreens() {
    document.querySelectorAll('.level-intro-screen, .question-screen, .level-complete-screen, .final-results-screen, .educational-slide, #introSlides, .title-slide')
        .forEach(screen => screen.classList.remove('active'));
}

// Setup event listeners
function setupEventListeners() {
    // Level start buttons
    document.getElementById('startLevel1').addEventListener('click', () => startLevel(1));
    document.getElementById('startLevel2').addEventListener('click', () => startLevel(2));
    document.getElementById('startLevel3').addEventListener('click', () => startLevel(3));
    document.getElementById('startLevel4')?.addEventListener('click', () => startLevel(4));

    // Level tabs
    document.querySelectorAll('.level-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const level = parseInt(tab.dataset.level);
            if (!tab.classList.contains('locked')) {
                switchToLevel(level);
            }
        });
    });

    // Continue buttons
    document.getElementById('continueToLevel2')?.addEventListener('click', () => {
        switchToLevel(2);
    });

    document.getElementById('continueToLevel3')?.addEventListener('click', () => {
        switchToLevel(3);
    });

    document.getElementById('continueToLevel4')?.addEventListener('click', () => {
        switchToLevel(4);
    });

    document.getElementById('continueToFinal')?.addEventListener('click', () => {
        showFinalResults();
    });

    // Restart button
    document.getElementById('restartGame')?.addEventListener('click', restartGame);
    
    // Popup close button
    document.getElementById('popupCloseButton').addEventListener('click', () => {
        document.getElementById('feedbackPopup').style.display = 'none';
    });
}

// Switch to level
function switchToLevel(level) {
    currentLevel = level;
    showLevelIntro(level);
    updateLevelTabs();
}

// Show intro slides
function showIntroSlides() {
    hideAllScreens();
    
    // Load first intro slide
    loadIntroSlide(0);
    
    // Show intro slides container
    const introSlidesElement = document.getElementById('introSlides');
    if (introSlidesElement) {
        introSlidesElement.classList.add('active');
    }
    
    // Setup intro slide navigation
    setupIntroSlideNavigation();
    
    // Scroll to top
    scrollToTop();
}

function loadIntroSlide(slideIndex) {
    const slide = introSlidesData[slideIndex];
    
    if (!slide) return;
    
    // Update slide content
    const imageElement = document.getElementById('introSlide1Image');
    const titleElement = document.getElementById('introSlide1Title');
    const subtitleElement = document.getElementById('introSlide1Subtitle');
    const textElement = document.getElementById('introSlide1Text');
    const counterElement = document.getElementById('introSlideCounter');
    
    if (imageElement && titleElement && subtitleElement && textElement && counterElement) {
        // Check if mobile or desktop
        const isMobile = window.innerWidth <= 768;
        const imageFile = isMobile ? slide.imageMobile : slide.imageDesktop;
        
        // Create image element
        imageElement.innerHTML = `<img src="./images/${imageFile}" alt="${slide.title}" class="educational-image" style="width: 100%; height: auto; border-radius: 10px; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);">`;
        imageElement.className = 'educational-image';
        imageElement.style.display = 'flex';
        imageElement.style.alignItems = 'center';
        imageElement.style.justifyContent = 'center';
        imageElement.style.overflow = 'hidden';
        
        titleElement.textContent = slide.title;
        subtitleElement.textContent = slide.subtitle;
        textElement.innerHTML = slide.text;
        
        // Update slide counter
        counterElement.textContent = `Rrëshqitja ${slideIndex + 1} nga ${introSlidesData.length}`;
        
        // Update button text for next button
        const nextButton = document.getElementById('introSlideNext');
        if (nextButton) {
            nextButton.textContent = slideIndex === introSlidesData.length - 1 ? 
                'Fillo lojën →' : 'Tjetri →';
        }
        
        // Scroll to top
        setTimeout(scrollToTop, 50);
    }
}

function setupIntroSlideNavigation() {
    const prevButton = document.getElementById('introSlidePrev');
    const nextButton = document.getElementById('introSlideNext');
    
    if (!prevButton || !nextButton) return;
    
    // Remove existing event listeners by cloning
    const newPrevButton = prevButton.cloneNode(true);
    const newNextButton = nextButton.cloneNode(true);
    
    prevButton.parentNode.replaceChild(newPrevButton, prevButton);
    nextButton.parentNode.replaceChild(newNextButton, nextButton);
    
    let currentIntroSlideIndex = 0;
    
    // Setup new event listeners
    newPrevButton.addEventListener('click', () => {
        if (currentIntroSlideIndex > 0) {
            currentIntroSlideIndex--;
            loadIntroSlide(currentIntroSlideIndex);
            newPrevButton.disabled = currentIntroSlideIndex === 0;
            newNextButton.textContent = currentIntroSlideIndex === introSlidesData.length - 1 ? 
                'Fillo lojën →' : 'Tjetri →';
			// Scroll to top - loadIntroSlide already has scrollToTop with timeout
        }
    });
    
    newNextButton.addEventListener('click', () => {
        if (currentIntroSlideIndex < introSlidesData.length - 1) {
            currentIntroSlideIndex++;
            loadIntroSlide(currentIntroSlideIndex);
            newPrevButton.disabled = false;
            newNextButton.textContent = currentIntroSlideIndex === introSlidesData.length - 1 ? 
                'Fillo lojën →' : 'Tjetri →';
            // Scroll to top - loadIntroSlide already has scrollToTop with timeout
        } else {
            // Last intro slide - show level 1 intro
            hideAllScreens();
            const level1Intro = document.getElementById('level1Intro');
            if (level1Intro) {
                level1Intro.classList.add('active');
                // Scroll to top
                scrollToTop();
            }
            updateLevelTabs();
        }
    });
    
    // Set initial button states
    newPrevButton.disabled = true;
    newNextButton.textContent = 'Tjetri →';
}

// Show level intro
function showLevelIntro(level) {
    hideAllScreens();
    
    if (level === 1) {
        // For level 1, show intro slides first
        showIntroSlides();
    } else {
        // For other levels, show the level intro directly
        const introElement = document.getElementById(`level${level}Intro`);
        if (introElement) {
            introElement.classList.add('active');
            // Scroll to top
            scrollToTop();
        }
    }
    
    // Update level tabs
    updateLevelTabs();
}

// Update level tabs
function updateLevelTabs() {
    // Get all level tabs in the document
    const allTabs = document.querySelectorAll('.level-tab');
    
    allTabs.forEach(tab => {
        const tabLevel = parseInt(tab.dataset.level);
        tab.classList.remove('active');
        
        if (tabLevel === currentLevel) {
            tab.classList.add('active');
        }
        
        // Unlock level 2 if level 1 is completed
        if (tabLevel === 2 && scores[1] > 0) {
            tab.classList.remove('locked');
        }
        
        // Unlock level 3 if level 2 is completed
        if (tabLevel === 3 && scores[2] > 0) {
            tab.classList.remove('locked');
        }

        // Unlock level 4 if level 3 is completed
        if (tabLevel === 4 && scores[3] > 0) {
            tab.classList.remove('locked');
        }

        // Mark as completed if score exists
        if (scores[tabLevel] > 0) {
            tab.classList.add('completed');
        }
    });
}

// Start level
function startLevel(level) {
    currentQuestionIndex = 0;
    currentSlideIndex = 0;
    
    if (level === 1) {
        showEducationalSlides(1);
    } else if (level === 2) {
        showEducationalSlides(2);
        // Reset drag drop state
        dragDropAnswers = {safe: [], risky: [], dangerous: []};
        dragDropSubmitted = false;
    } else if (level === 3) {
        showEducationalSlides(3);
    } else if (level === 4) {
        showEducationalSlides(4);
    }
}

// Show educational slides
function showEducationalSlides(level) {
    const slides = gameData.levels[level-1].educationalSlides;
    
    // Hide all screens including title slide
    document.querySelectorAll('.level-intro-screen, .question-screen, .level-complete-screen, .final-results-screen, .educational-slide, .title-slide')
        .forEach(screen => screen.classList.remove('active'));
    
    // Load first slide
    loadEducationalSlide(level, 0);
    
    // Show slides container
    const slidesElement = document.getElementById(`level${level}Slides`);
    if (slidesElement) {
        slidesElement.classList.add('active');
    }
    
    // Setup slide navigation
    setupSlideNavigation(level, slides.length);
}

function loadEducationalSlide(level, slideIndex) {
    const slides = gameData.levels[level-1].educationalSlides;
    const slide = slides[slideIndex];
    
    // Update slide content
    const imageElement = document.getElementById(`level${level}Slide1Image`);
    const titleElement = document.getElementById(`level${level}Slide1Title`);
    const subtitleElement = document.getElementById(`level${level}Slide1Subtitle`);
    const textElement = document.getElementById(`level${level}Slide1Text`);
    
    if (imageElement && titleElement && subtitleElement && textElement) {
        // Check if mobile or desktop
        const isMobile = window.innerWidth <= 768;
        const imageSource = isMobile && slide.imageMobile ? slide.imageMobile : slide.image;
        
        if (imageSource) {
            imageElement.innerHTML = `<img src="${imageSource}" alt="${slide.title}" class="educational-image">`;
            imageElement.className = 'educational-image';
        } else {
            imageElement.innerHTML = 'Shto foto këtu';
            imageElement.className = 'educational-image-placeholder';
        }
        
        titleElement.textContent = slide.title;
        subtitleElement.textContent = slide.subtitle;
        textElement.textContent = slide.text;
        
        // Update slide counter
        const counterElement = document.getElementById(`level${level}SlideCounter`);
        if (counterElement) {
            counterElement.textContent = `Rrëshqitja ${slideIndex + 1} nga ${slides.length}`;
        }
        
        // Update button text for next button
        const nextButton = document.getElementById(`level${level}SlideNext`);
        if (nextButton) {
            nextButton.textContent = slideIndex === slides.length - 1 ? 
                'Tjetri →' : 'Tjetri →';
        }
        // Scroll to top
        scrollToTop();
    }
    
    currentSlideIndex = slideIndex;
}

function setupSlideNavigation(level, totalSlides) {
    const prevButton = document.getElementById(`level${level}SlidePrev`);
    const nextButton = document.getElementById(`level${level}SlideNext`);
    
    if (!prevButton || !nextButton) return;
    
    // Remove existing event listeners
    const newPrevButton = prevButton.cloneNode(true);
    const newNextButton = nextButton.cloneNode(true);
    
    prevButton.parentNode.replaceChild(newPrevButton, prevButton);
    nextButton.parentNode.replaceChild(newNextButton, nextButton);
    
    // Setup new event listeners
    newPrevButton.addEventListener('click', () => {
        if (currentSlideIndex > 0) {
            loadEducationalSlide(level, currentSlideIndex - 1);
            newPrevButton.disabled = currentSlideIndex === 0;
            newNextButton.textContent = currentSlideIndex === totalSlides - 1 ? 
                'Tjetri →' : 'Tjetri →';
        }
    });
    
    newNextButton.addEventListener('click', () => {
        if (currentSlideIndex < totalSlides - 1) {
            loadEducationalSlide(level, currentSlideIndex + 1);
            newPrevButton.disabled = false;
            newNextButton.textContent = currentSlideIndex === totalSlides - 1 ? 
                'Tjetri →' : 'Tjetri →';
        } else {
            // Last slide - start questions
            if (level === 1) {
                currentQuestionIndex = 0;
                loadLevel1Question();
            } else if (level === 2) {
                initializeDragDrop();
            } else if (level === 3) {
                currentQuestionIndex = 0;
                loadLevel3Question();
            } else if (level === 4) {
                currentQuestionIndex = 0;
                loadLevel4Question();
            }
        }
    });
    
    // Set initial button states
    newPrevButton.disabled = currentSlideIndex === 0;
    newNextButton.textContent = currentSlideIndex === totalSlides - 1 ? 
        'Tjetri →' : 'Tjetri →';
}

// ============ LEVEL 1 FUNCTIONS ============
function loadLevel1Question() {
    chatSoundPlayed = false;
    const level = gameData.levels[0];
    const question = level.questions[currentQuestionIndex];
    
    // Create question screen HTML
    const questionScreen = document.getElementById('level1Questions');
    questionScreen.innerHTML = `
        <div class="header" style="background-color:#4CAF50; background:linear-gradient(135deg, #4CAF50 0%, #9efd57 100%)">
            <h1>${gameData.levels[0].fullTitle}</h1>
        </div>
        
        <div class="question-header">
            <div class="question-title">${question.params.title}</div>
            <div class="question-text">${question.params.question}</div>
        </div>
        <div class="answers-container" id="level1AnswersContainer"></div>
        <button id="level1Submit" class="submit-button" ${userAnswers[1][currentQuestionIndex]?.submitted ? 'disabled' : ''}>
            Konfirmo përgjigjen
        </button>
        <div class="navigation">
            <button id="level1Prev" class="nav-button" ${currentQuestionIndex === 0 ? 'disabled' : ''}>
                ← Paraardhësi
            </button>
            <div class="progress-section">
                <div class="progress-bar">
                    <div class="progress-fill" id="level1Progress"></div>
                </div>
                <div class="progress-text" id="level1ProgressText"></div>
            </div>
            <button id="level1Next" class="nav-button" ${userAnswers[1][currentQuestionIndex]?.submitted ? '' : 'disabled'}>
                Tjetri →
            </button>
        </div>
    `;
    
    // Load answers
    const answersContainer = document.getElementById('level1AnswersContainer');
    question.params.answers.forEach((answer, i) => {
        const answerElement = document.createElement('div');
        answerElement.className = 'answer-option';
        
        // Check if this answer was previously selected
        const isSelected = userAnswers[1][currentQuestionIndex]?.index === i;
        if (isSelected) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `<div class="answer-text">${answer.Option}</div>`;
        
        // If answer was already submitted, disable it
        if (userAnswers[1][currentQuestionIndex]?.submitted) {
            answerElement.style.pointerEvents = 'none';
            answerElement.style.opacity = '0.7';
        } else {
            answerElement.addEventListener('click', () => selectLevel1Answer(i));
        }
        
        answersContainer.appendChild(answerElement);
    });
    
    // Setup event listeners for this question
    setupLevel1QuestionListeners();
    
    // Update progress
    updateLevel1Progress();
    
    // Show the question screen
    showScreen('level1Questions');
    
    // Scroll to top
    scrollToTop();
}

function setupLevel1QuestionListeners() {
    // Submit button
    const submitBtn = document.getElementById('level1Submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitLevel1Answer);
    }
    
    // Previous button
    const prevBtn = document.getElementById('level1Prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                loadLevel1Question();
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('level1Next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < gameData.levels[0].questions.length - 1) {
                currentQuestionIndex++;
                loadLevel1Question();
            } else {
                completeLevel(1);
            }
        });
    }
}

function selectLevel1Answer(answerIndex) {
    // Check if answer has already been submitted for this question
    if (userAnswers[1][currentQuestionIndex] !== undefined && 
        userAnswers[1][currentQuestionIndex].submitted) {
        return; // Don't allow changes if already submitted
    }
    
    const answerElements = document.querySelectorAll('#level1AnswersContainer .answer-option');
    
    // Remove selection from all answers
    answerElements.forEach(el => el.classList.remove('selected'));
    
    // Add selection to clicked answer
    answerElements[answerIndex].classList.add('selected');
    
    // Store selection
    userAnswers[1][currentQuestionIndex] = {
        index: answerIndex,
        submitted: false
    };
    
    // Enable submit button
    const submitBtn = document.getElementById('level1Submit');
    if (submitBtn) {
        submitBtn.disabled = false;
    }
}

function submitLevel1Answer() {
    if (userAnswers[1][currentQuestionIndex] === undefined) return;
    
    const answerIndex = userAnswers[1][currentQuestionIndex].index;
    const question = gameData.levels[0].questions[currentQuestionIndex];
    const answer = question.params.answers[answerIndex];
    
    // Mark answer as submitted
    userAnswers[1][currentQuestionIndex].submitted = true;
    
    // Calculate points
    scores[1] += answer.grade_points;
    
    // Disable all answer options
    const answerElements = document.querySelectorAll('#level1AnswersContainer .answer-option');
    answerElements.forEach(el => {
        el.style.pointerEvents = 'none'; // Disable clicking
        el.style.opacity = '0.7'; // Make them appear disabled
    });
    
    // Show feedback
    showFeedbackPopup(answer.grade_points, answer.chosenFeedback);
    
    // Enable next button
    const nextBtn = document.getElementById('level1Next');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
    
    const submitBtn = document.getElementById('level1Submit');
    if (submitBtn) {
        submitBtn.disabled = true;
    }
}

function updateLevel1Progress() {
    const progress = ((currentQuestionIndex + 1) / gameData.levels[0].questions.length) * 100;
    const progressFill = document.getElementById('level1Progress');
    const progressText = document.getElementById('level1ProgressText');
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    if (progressText) {
        progressText.textContent = `Pyetja ${currentQuestionIndex + 1} nga ${gameData.levels[0].questions.length}`;
    }
}

// ============ LEVEL 2 DRAG & DROP FUNCTIONS ============
function initializeDragDrop() {
    const dragItemsPool = document.getElementById('dragItemsPool');
    dragItemsPool.innerHTML = '';
    
    // Combine all items
    const allItems = [
        ...gameData.levels[1].dragDropItems.safe,
        ...gameData.levels[1].dragDropItems.risky,
        ...gameData.levels[1].dragDropItems.dangerous
    ];
    
    // Shuffle items
    const shuffledItems = [...allItems].sort(() => Math.random() - 0.5);
    
    // Create draggable items
    shuffledItems.forEach((item, index) => {
        const dragItem = document.createElement('div');
        dragItem.className = 'drag-item';
        dragItem.textContent = item;
        dragItem.draggable = true;
        dragItem.dataset.id = index;
        dragItem.dataset.text = item;
        
        dragItem.addEventListener('dragstart', handleDragStart);
        dragItem.addEventListener('dragend', handleDragEnd);
        dragItemsPool.appendChild(dragItem);
    });
    
    // Setup drop zones
    document.querySelectorAll('.basket-items').forEach(basket => {
        basket.innerHTML = ''; // Clear any existing items
        basket.addEventListener('dragover', handleDragOver);
        basket.addEventListener('drop', handleDrop);
        basket.addEventListener('dragenter', handleDragEnter);
        basket.addEventListener('dragleave', handleDragLeave);
        basket.addEventListener('dragend', handleDragEnd);
    });
    
    // Clear previous answers
    dragDropAnswers = {safe: [], risky: [], dangerous: []};
    
    // Setup submit button
    const submitButton = document.getElementById('dragDropSubmit');
    submitButton.disabled = true;
    submitButton.addEventListener('click', submitDragDropAnswers);
    
    // Setup navigation
    document.getElementById('dragDropNext').addEventListener('click', () => {
        if (dragDropSubmitted) {
            loadLevel2Question(0); // Start with question 2 (index 0 since drag drop is question 1)
        }
    });
    
    // Show drag drop screen
    showScreen('level2DragDrop');
    
    // Scroll to top
    scrollToTop();
}

// Drag and drop handlers
function handleDragStart(e) {
    draggedItem = e.target;
    dragSourceElement = e.target;
    dragInProgress = true;
    
    // Use opacity instead of display none
    e.target.style.opacity = '0.4';
    
    // Set drag image
    e.dataTransfer.setData('text/plain', e.target.dataset.text);
    e.dataTransfer.effectAllowed = 'move';
    
    // Store original parent to restore if needed
    e.target.dataset.originalParent = e.target.parentElement.id;
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e) {
    e.preventDefault();
    dragInProgress = false;
    
    const basket = e.target.closest('.basket-items');
    if (!basket) {
        // If dropped outside a basket, restore the item
        restoreDraggedItem();
        return;
    }
    
    const category = basket.dataset.category;
    
    // Check if item is already in a basket
    const existingItem = document.querySelector(`.drag-item[data-text="${draggedItem.dataset.text}"]`);
    if (existingItem && existingItem.parentElement.classList.contains('basket-items')) {
        // Remove from previous basket
        const prevCategory = existingItem.parentElement.dataset.category;
        dragDropAnswers[prevCategory] = dragDropAnswers[prevCategory].filter(item => item !== draggedItem.dataset.text);
        existingItem.remove();
    }
    
    // Create a new item for the basket
    const newItem = document.createElement('div');
    newItem.className = 'drag-item';
    newItem.textContent = draggedItem.dataset.text;
    newItem.draggable = true;
    newItem.dataset.id = draggedItem.dataset.id;
    newItem.dataset.text = draggedItem.dataset.text;
    
    newItem.addEventListener('dragstart', handleDragStart);
    basket.appendChild(newItem);
    
    // Store answer
    if (!dragDropAnswers[category].includes(draggedItem.dataset.text)) {
        dragDropAnswers[category].push(draggedItem.dataset.text);
    }
    
    // Remove from pool if it came from there
    if (draggedItem.parentElement.id === 'dragItemsPool') {
        draggedItem.remove();
    } else {
        // If it was already in a basket, restore the original dragged item
        restoreDraggedItem();
    }
    
    // Reset dragged item
    draggedItem = null;
    dragSourceElement = null;
    
    // Check if all items are placed
    checkDragDropCompletion();
}

function handleDragEnter(e) {
    e.preventDefault();
    const basket = e.target.closest('.basket-items');
    if (basket) {
        basket.classList.add('drag-over');
    }
}

function handleDragLeave(e) {
    const basket = e.target.closest('.basket-items');
    if (basket) {
        basket.classList.remove('drag-over');
    }
}

function handleDragEnd(e) {
    dragInProgress = false;
    
    // Remove drag-over class from all baskets
    document.querySelectorAll('.basket-items').forEach(basket => {
        basket.classList.remove('drag-over');
    });
    
    // If drag was not completed (item not dropped), restore it
    if (draggedItem && dragSourceElement) {
        restoreDraggedItem();
    }
    
    draggedItem = null;
    dragSourceElement = null;
}

function restoreDraggedItem() {
    if (!dragSourceElement) return;
    
    // Restore opacity
    dragSourceElement.style.opacity = '1';
    dragSourceElement.style.display = 'block';
    
    // Remove dragging class
    dragSourceElement.classList.remove('dragging');
    
    draggedItem = null;
}

function checkDragDropCompletion() {
    const totalItems = [
        ...gameData.levels[1].dragDropItems.safe,
        ...gameData.levels[1].dragDropItems.risky,
        ...gameData.levels[1].dragDropItems.dangerous
    ].length;
    
    const placedItems = Object.values(dragDropAnswers).reduce((sum, arr) => sum + arr.length, 0);
    
    const submitButton = document.getElementById('dragDropSubmit');
    if (submitButton) {
        submitButton.disabled = placedItems !== totalItems;
    }
}

// Submit drag drop answers
function submitDragDropAnswers() {
    let score = 0;
    let feedback = "<p><strong>Rezultati nga zvarritja dhe lëshimi:</strong></p><ul>";
    
    // Check safe items
    gameData.levels[1].dragDropItems.safe.forEach(item => {
        if (dragDropAnswers.safe.includes(item)) {
            score += 20;
            feedback += `<li>✅ ${item} - <strong>+20 pikë</strong></li>`;
        } else {
            feedback += `<li>❌ ${item} - <strong>0 pikë</strong> (duhet të ishte në shportën jeshile)</li>`;
        }
    });
    
    // Check risky items
    gameData.levels[1].dragDropItems.risky.forEach(item => {
        if (dragDropAnswers.risky.includes(item)) {
            score += 20;
            feedback += `<li>✅ ${item} - <strong>+20 pikë</strong></li>`;
        } else {
            feedback += `<li>❌ ${item} - <strong>0 pikë</strong> (duhet të ishte në shportën portokalli)</li>`;
        }
    });
    
    // Check dangerous items
    gameData.levels[1].dragDropItems.dangerous.forEach(item => {
        if (dragDropAnswers.dangerous.includes(item)) {
            score += 20;
            feedback += `<li>✅ ${item} - <strong>+20 pikë</strong></li>`;
        } else {
            feedback += `<li>❌ ${item} - <strong>0 pikë</strong> (duhet të ishte në shportën e kuqe)</li>`;
        }
    });
    
    feedback += "</ul>";
    
    // Store score for drag drop
    scores[2] = score;
    dragDropSubmitted = true;
    
    // Disable submit button
    const submitButton = document.getElementById('dragDropSubmit');
    if (submitButton) {
        submitButton.disabled = true;
    }
    
    // Enable next button
    const nextButton = document.getElementById('dragDropNext');
    if (nextButton) {
        nextButton.disabled = false;
    }
    
    // Show feedback popup
    const maxScore = 100;
    const percentage = Math.round((score / maxScore) * 100);
    
    let emoji, title, colorClass;
    if (percentage >= 80) {
        emoji = "🏆";
        title = "Shkëlqyeshëm!";
        colorClass = "popup-grade-100";
    } else if (percentage >= 60) {
        emoji = "👍";
        title = "Mirë!";
        colorClass = "popup-grade-50";
    } else {
        emoji = "⚠️";
        title = "Kujdes!";
        colorClass = "popup-grade-0";
    }
    
    showFeedbackPopup(
        score,
        feedback,
        emoji,
        title,
        colorClass,
        `Pikët e fituara: ${score}/100`
    );
}

// ============ LEVEL 2 REGULAR QUESTIONS ============
function loadLevel2Question(index) {
    chatSoundPlayed = false;
    const level = gameData.levels[1];
    const question = level.questions[index];
    
    // Create question screen HTML
    const questionScreen = document.getElementById('level2Questions');
    questionScreen.innerHTML = `
        <div class="header" style="background-color:#FF9800;background: linear-gradient(135deg, #faa831 0%, #e4921c 100%);">
            <h1>${gameData.levels[1].fullTitle}</h1>
        </div>

        <div class="question-header">
            <div class="question-title">${question.params.title}</div>
            <div class="question-text">${question.params.question}</div>
        </div>
        <div class="answers-container" id="level2AnswersContainer"></div>
        <button id="level2Submit" class="submit-button" ${userAnswers[2][index]?.submitted ? 'disabled' : ''}>
            Konfirmo përgjigjen
        </button>
        <div class="navigation">
            <button id="level2Prev" class="nav-button" ${index === 0 ? 'disabled' : ''}>
                ← Paraardhësi
            </button>
            <div class="progress-section">
                <div class="progress-bar">
                    <div class="progress-fill" id="level2Progress"></div>
                </div>
                <div class="progress-text" id="level2ProgressText"></div>
            </div>
            <button id="level2Next" class="nav-button" ${userAnswers[2][index]?.submitted ? '' : 'disabled'}>
                Tjetri →
            </button>
        </div>
    `;
    
    // Load answers
    const answersContainer = document.getElementById('level2AnswersContainer');
    question.params.answers.forEach((answer, i) => {
        const answerElement = document.createElement('div');
        answerElement.className = 'answer-option';
        
        // Check if this answer was previously selected
        const isSelected = userAnswers[2][index]?.index === i;
        if (isSelected) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `<div class="answer-text">${answer.Option}</div>`;
        
        // If answer was already submitted, disable it
        if (userAnswers[2][index]?.submitted) {
            answerElement.style.pointerEvents = 'none';
            answerElement.style.opacity = '0.7';
        } else {
            answerElement.addEventListener('click', () => selectLevel2Answer(i, index));
        }
        
        answersContainer.appendChild(answerElement);
    });
    
    // Setup event listeners for this question
    setupLevel2QuestionListeners(index);
    
    // Update progress (add 1 because drag drop is question 1)
    updateLevel2Progress(index + 1);
    
    // Show the question screen
    showScreen('level2Questions');
    
    // Scroll to top
    scrollToTop();
}

function setupLevel2QuestionListeners(index) {
    // Submit button
    const submitBtn = document.getElementById('level2Submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => submitLevel2Answer(index));
    }
    
    // Previous button
    const prevBtn = document.getElementById('level2Prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (index > 0) {
                loadLevel2Question(index - 1);
            } else {
                // Go back to drag drop
                showScreen('level2DragDrop');
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('level2Next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (index < gameData.levels[1].questions.length - 1) {
                loadLevel2Question(index + 1);
            } else {
                completeLevel(2);
            }
        });
    }
}

function selectLevel2Answer(answerIndex, questionIndex) {
    // Check if answer has already been submitted for this question
    if (userAnswers[2][questionIndex] !== undefined && 
        userAnswers[2][questionIndex].submitted) {
        return; // Don't allow changes if already submitted
    }
    
    const answerElements = document.querySelectorAll('#level2AnswersContainer .answer-option');
    
    // Remove selection from all answers
    answerElements.forEach(el => el.classList.remove('selected'));
    
    // Add selection to clicked answer
    answerElements[answerIndex].classList.add('selected');
    
    // Store selection
    userAnswers[2][questionIndex] = {
        index: answerIndex,
        submitted: false
    };
    
    // Enable submit button
    const submitBtn = document.getElementById('level2Submit');
    if (submitBtn) {
        submitBtn.disabled = false;
    }
}

function submitLevel2Answer(questionIndex) {
    if (userAnswers[2][questionIndex] === undefined) return;
    
    const answerIndex = userAnswers[2][questionIndex].index;
    const question = gameData.levels[1].questions[questionIndex];
    const answer = question.params.answers[answerIndex];
    
    // Mark answer as submitted
    userAnswers[2][questionIndex].submitted = true;
    
    // Calculate points (add to existing score from drag drop)
    scores[2] += answer.grade_points;
    
    // Disable all answer options
    const answerElements = document.querySelectorAll('#level2AnswersContainer .answer-option');
    answerElements.forEach(el => {
        el.style.pointerEvents = 'none'; // Disable clicking
        el.style.opacity = '0.7'; // Make them appear disabled
    });
    
    // Show feedback
    showFeedbackPopup(answer.grade_points, answer.chosenFeedback);
    
    // Enable next button
    const nextBtn = document.getElementById('level2Next');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
    
    const submitBtn = document.getElementById('level2Submit');
    if (submitBtn) {
        submitBtn.disabled = true;
    }
}

function updateLevel2Progress(questionNumber) {
    const totalQuestions = gameData.levels[1].questions.length + 1; // +1 for drag drop
    const progress = ((questionNumber + 1) / totalQuestions) * 100;
    const progressFill = document.getElementById('level2Progress');
    const progressText = document.getElementById('level2ProgressText');
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    if (progressText) {
        progressText.textContent = `Pyetja ${questionNumber + 1} nga ${totalQuestions}`;
    }
}

// ============ LEVEL 3 FUNCTIONS ============
function loadLevel3Question() {
    chatSoundPlayed = false;
    const level = gameData.levels[2];
    const question = level.questions[currentQuestionIndex];
    
    // Create question screen HTML
    const questionScreen = document.getElementById('level3Questions');
    questionScreen.innerHTML = `
        <div class="header" style="background-color:#FF9800;background: linear-gradient(135deg, #0066a1 0%, #56a9d9 100%);">
            <h1>${gameData.levels[2].fullTitle}</h1>
        </div>
        <div class="question-header">
            <div class="question-title">${question.params.title}</div>
            <div class="question-text">${question.params.question}</div>
        </div>
        <div class="answers-container" id="level3AnswersContainer"></div>
        <button id="level3Submit" class="submit-button" ${userAnswers[3][currentQuestionIndex]?.submitted ? 'disabled' : ''}>
            Konfirmo përgjigjen
        </button>
        <div class="navigation">
            <button id="level3Prev" class="nav-button" ${currentQuestionIndex === 0 ? 'disabled' : ''}>
                ← Paraardhësi
            </button>
            <div class="progress-section">
                <div class="progress-bar">
                    <div class="progress-fill" id="level3Progress"></div>
                </div>
                <div class="progress-text" id="level3ProgressText"></div>
            </div>
            <button id="level3Next" class="nav-button" ${userAnswers[3][currentQuestionIndex]?.submitted ? '' : 'disabled'}>
                Tjetri →
            </button>
        </div>
    `;
    
    // Load answers
    const answersContainer = document.getElementById('level3AnswersContainer');
    question.params.answers.forEach((answer, i) => {
        const answerElement = document.createElement('div');
        answerElement.className = 'answer-option';
        
        // Check if this answer was previously selected
        const isSelected = userAnswers[3][currentQuestionIndex]?.index === i;
        if (isSelected) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `<div class="answer-text">${answer.Option}</div>`;
        
        // If answer was already submitted, disable it
        if (userAnswers[3][currentQuestionIndex]?.submitted) {
            answerElement.style.pointerEvents = 'none';
            answerElement.style.opacity = '0.7';
        } else {
            answerElement.addEventListener('click', () => selectLevel3Answer(i));
        }
        
        answersContainer.appendChild(answerElement);
    });
    
    // Setup event listeners for this question
    setupLevel3QuestionListeners();
    
    // Update progress
    updateLevel3Progress();
    
    // Show the question screen
    showScreen('level3Questions');
    
    // Scroll to top
    scrollToTop();
}

function setupLevel3QuestionListeners() {
    // Submit button
    const submitBtn = document.getElementById('level3Submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitLevel3Answer);
    }
    
    // Previous button
    const prevBtn = document.getElementById('level3Prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                loadLevel3Question();
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('level3Next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < gameData.levels[2].questions.length - 1) {
                currentQuestionIndex++;
                loadLevel3Question();
            } else {
                completeLevel(3);
            }
        });
    }
}

function selectLevel3Answer(answerIndex) {
    // Check if answer has already been submitted for this question
    if (userAnswers[3][currentQuestionIndex] !== undefined && 
        userAnswers[3][currentQuestionIndex].submitted) {
        return; // Don't allow changes if already submitted
    }
    
    const answerElements = document.querySelectorAll('#level3AnswersContainer .answer-option');
    
    // Remove selection from all answers
    answerElements.forEach(el => el.classList.remove('selected'));
    
    // Add selection to clicked answer
    answerElements[answerIndex].classList.add('selected');
    
    // Store selection
    userAnswers[3][currentQuestionIndex] = {
        index: answerIndex,
        submitted: false
    };
    
    // Enable submit button
    const submitBtn = document.getElementById('level3Submit');
    if (submitBtn) {
        submitBtn.disabled = false;
    }
}

function submitLevel3Answer() {
    if (userAnswers[3][currentQuestionIndex] === undefined) return;
    
    const answerIndex = userAnswers[3][currentQuestionIndex].index;
    const question = gameData.levels[2].questions[currentQuestionIndex];
    const answer = question.params.answers[answerIndex];
    
    // Mark answer as submitted
    userAnswers[3][currentQuestionIndex].submitted = true;
    
    // Calculate points
    scores[3] += answer.grade_points;
    
    // Disable all answer options
    const answerElements = document.querySelectorAll('#level3AnswersContainer .answer-option');
    answerElements.forEach(el => {
        el.style.pointerEvents = 'none'; // Disable clicking
        el.style.opacity = '0.7'; // Make them appear disabled
    });
    
    // Show feedback
    showFeedbackPopup(answer.grade_points, answer.chosenFeedback);
    
    // Enable next button
    const nextBtn = document.getElementById('level3Next');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
    
    const submitBtn = document.getElementById('level3Submit');
    if (submitBtn) {
        submitBtn.disabled = true;
    }
}

function updateLevel3Progress() {
    const progress = ((currentQuestionIndex + 1) / gameData.levels[2].questions.length) * 100;
    const progressFill = document.getElementById('level3Progress');
    const progressText = document.getElementById('level3ProgressText');
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    if (progressText) {
        progressText.textContent = `Pyetja ${currentQuestionIndex + 1} nga ${gameData.levels[2].questions.length}`;
    }
}

// ============ LEVEL 4 FUNCTIONS ============
function loadLevel4Question() {
    chatSoundPlayed = false;
    const level = gameData.levels[3];
    const question = level.questions[currentQuestionIndex];
    
    // Create question screen HTML
    const questionScreen = document.getElementById('level4Questions');
    questionScreen.innerHTML = `
        <div class="header" style="background-color: #d93234; background: linear-gradient(135deg, #d93234 0%, #fb7b7d 100%);">
            <h1>${gameData.levels[3].fullTitle}</h1>
        </div>
        <div class="question-header">
            <div class="question-title">${question.params.title}</div>
            <div class="question-text">${question.params.question}</div>
        </div>
        <div class="answers-container" id="level4AnswersContainer"></div>
        <button id="level4Submit" class="submit-button" ${userAnswers[4]?.[currentQuestionIndex]?.submitted ? 'disabled' : ''}>
            Konfirmo përgjigjen
        </button>
        <div class="navigation">
            <button id="level4Prev" class="nav-button" ${currentQuestionIndex === 0 ? 'disabled' : ''}>
                ← Paraardhësi
            </button>
            <div class="progress-section">
                <div class="progress-bar">
                    <div class="progress-fill" id="level4Progress"></div>
                </div>
                <div class="progress-text" id="level4ProgressText"></div>
            </div>
            <button id="level4Next" class="nav-button" ${userAnswers[4]?.[currentQuestionIndex]?.submitted ? '' : 'disabled'}>
                Tjetri →
            </button>
        </div>
    `;
    
    // Load answers
    const answersContainer = document.getElementById('level4AnswersContainer');
    question.params.answers.forEach((answer, i) => {
        const answerElement = document.createElement('div');
        answerElement.className = 'answer-option';
        
        // Check if this answer was previously selected
        const isSelected = userAnswers[4]?.[currentQuestionIndex]?.index === i;
        if (isSelected) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `<div class="answer-text">${answer.Option}</div>`;
        
        // If answer was already submitted, disable it
        if (userAnswers[4]?.[currentQuestionIndex]?.submitted) {
            answerElement.style.pointerEvents = 'none';
            answerElement.style.opacity = '0.7';
        } else {
            answerElement.addEventListener('click', () => selectLevel4Answer(i));
        }
        
        answersContainer.appendChild(answerElement);
    });
    
    // Setup event listeners for this question
    setupLevel4QuestionListeners();
    
    // Update progress
    updateLevel4Progress();
    
    // Show the question screen
    showScreen('level4Questions');
    
    // Scroll to top
    scrollToTop();
}

function setupLevel4QuestionListeners() {
    // Submit button
    const submitBtn = document.getElementById('level4Submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitLevel4Answer);
    }
    
    // Previous button
    const prevBtn = document.getElementById('level4Prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                loadLevel4Question();
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('level4Next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < gameData.levels[3].questions.length - 1) {
                currentQuestionIndex++;
                loadLevel4Question();
            } else {
                completeLevel(4);
            }
        });
    }
}

function selectLevel4Answer(answerIndex) {
    // Initialize userAnswers for level 4 if not exists
    if (!userAnswers[4]) {
        userAnswers[4] = {};
    }
    
    // Check if answer has already been submitted for this question
    if (userAnswers[4][currentQuestionIndex] !== undefined && 
        userAnswers[4][currentQuestionIndex].submitted) {
        return; // Don't allow changes if already submitted
    }
    
    const answerElements = document.querySelectorAll('#level4AnswersContainer .answer-option');
    
    // Remove selection from all answers
    answerElements.forEach(el => el.classList.remove('selected'));
    
    // Add selection to clicked answer
    answerElements[answerIndex].classList.add('selected');
    
    // Store selection
    userAnswers[4][currentQuestionIndex] = {
        index: answerIndex,
        submitted: false
    };
    
    // Enable submit button
    const submitBtn = document.getElementById('level4Submit');
    if (submitBtn) {
        submitBtn.disabled = false;
    }
}

function submitLevel4Answer() {
    if (!userAnswers[4] || userAnswers[4][currentQuestionIndex] === undefined) return;
    
    const answerIndex = userAnswers[4][currentQuestionIndex].index;
    const question = gameData.levels[3].questions[currentQuestionIndex];
    const answer = question.params.answers[answerIndex];
    
    // Mark answer as submitted
    userAnswers[4][currentQuestionIndex].submitted = true;
    
    // Calculate points
    if (!scores[4]) scores[4] = 0;
    scores[4] += answer.grade_points;
    
    // Disable all answer options
    const answerElements = document.querySelectorAll('#level4AnswersContainer .answer-option');
    answerElements.forEach(el => {
        el.style.pointerEvents = 'none'; // Disable clicking
        el.style.opacity = '0.7'; // Make them appear disabled
    });
    
    // Show feedback
    showFeedbackPopup(answer.grade_points, answer.chosenFeedback);
    
    // Enable next button
    const nextBtn = document.getElementById('level4Next');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
    
    const submitBtn = document.getElementById('level4Submit');
    if (submitBtn) {
        submitBtn.disabled = true;
    }
}

function updateLevel4Progress() {
    const progress = ((currentQuestionIndex + 1) / gameData.levels[3].questions.length) * 100;
    const progressFill = document.getElementById('level4Progress');
    const progressText = document.getElementById('level4ProgressText');
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    if (progressText) {
        progressText.textContent = `Pyetja ${currentQuestionIndex + 1} nga ${gameData.levels[3].questions.length}`;
    }
}

// ============ COMMON FUNCTIONS ============
function showScreen(screenId) {
    // Hide all screens
    hideAllScreens();
    
    // Show requested screen
    const screenElement = document.getElementById(screenId);
    if (screenElement) {
        screenElement.classList.add('active');
    }
}

function showFeedbackPopup(points, feedback, emoji = '', title = '', colorClass = '', pointsText = '') {
    // Set default values based on points
    if (!emoji) {
        if (points === 100) {
            emoji = "🏆";
            title = "Shkëlqyeshëm!";
            colorClass = "popup-grade-100";
        } else if (points === 50) {
            emoji = "👍";
            title = "Mirë!";
            colorClass = "popup-grade-50";
        } else {
            emoji = "⚠️";
            title = "Kujdes!";
            colorClass = "popup-grade-0";
        }
    }
    
    if (!pointsText) {
        pointsText = `Pikët e fituara: ${points}/100`;
    }
    
    // Set popup content
    document.getElementById('popupEmoji').textContent = emoji;
    document.getElementById('popupTitle').textContent = title;
    document.getElementById('popupFeedback').innerHTML = feedback;
    document.getElementById('popupPoints').textContent = pointsText;
    
    // Set popup color theme
    document.getElementById('popupContent').className = "popup-content " + colorClass;

    // Play sound based on feedback type
    playFeedbackSound(feedback, emoji);
    
    // Show popup
    document.getElementById('feedbackPopup').style.display = "flex";
}

function completeLevel(level) {
    const levelScore = scores[level];
    const maxScore = gameData.levels[level-1].maxScore;
    const percentage = Math.round((levelScore / maxScore) * 100);
    
    // Update score display
    const scoreElement = document.getElementById(`level${level}Score`);
    const percentageElement = document.getElementById(`level${level}Percentage`);
    
    if (scoreElement) {
        scoreElement.textContent = `${levelScore}/${maxScore}`;
        scoreElement.className = 'level-score-display';
        if (percentage >= 80) scoreElement.classList.add('score-excellent');
        else if (percentage >= 60) scoreElement.classList.add('score-good');
        else if (percentage >= 40) scoreElement.classList.add('score-average');
        else scoreElement.classList.add('score-poor');
    }
    
    if (percentageElement) {
        percentageElement.textContent = `${percentage}%`;
    }
    
    // Show completion screen first
    showScreen(`level${level}Complete`);
    // Scroll to top
    scrollToTop();
    
    // IMPORTANT: Update level tabs to unlock next level
    updateLevelTabs();
    
    // For level 4, immediately show final results
    if (level === 4) {
        // Small delay to ensure UI updates
        setTimeout(() => {
            showFinalResults();
        }, 6000);
    }
}

function showFinalResults() {
    const totalScore = scores[1] + scores[2] + scores[3] + (scores[4] || 0);
    const maxScore = gameData.levels[0].maxScore + gameData.levels[1].maxScore + 
                     gameData.levels[2].maxScore + gameData.levels[3].maxScore;
    const percentage = Math.round((totalScore / maxScore) * 100);
    
    // Update score display
    document.getElementById('finalTotalScore').textContent = `${totalScore}/${maxScore}`;
    document.getElementById('finalTotalPercentage').textContent = `${percentage}%`;
    
    // Add color class
    const scoreElement = document.getElementById('finalTotalScore');
    scoreElement.className = 'final-score-display';
    if (percentage >= 80) scoreElement.classList.add('score-excellent');
    else if (percentage >= 60) scoreElement.classList.add('score-good');
    else if (percentage >= 40) scoreElement.classList.add('score-average');
    else scoreElement.classList.add('score-poor');
    
    // Update message
    let message = '';
    if (percentage >= 80) {
        message = '🏆 E SHKËLQYER! Sillesh si një hero i vërtetë dixhital!';
    } else if (percentage >= 60) {
        message = '👍 MIRË! Ke aftësi të mira, por ende ke për të mësuar.';
    } else if (percentage >= 40) {
        message = '💡 MESATAR. Siguria në internet është e rëndësishme - vlen të edukohesh më shumë.';
    } else {
        message = '⚠️ KUJDES! Duhet të mësosh më shumë për sigurinë në internet.';
    }
    document.getElementById('finalMessage').textContent = message;
    
    showScreen('finalResults');
    
    // Scroll to top
    scrollToTop();
}

function restartGame() {
    // Reset game state
    currentLevel = 1;
    currentQuestionIndex = 0;
    currentSlideIndex = 0;
    userAnswers = {1: {}, 2: {}, 3: {}, 4: {}};
    scores = {1: 0, 2: 0, 3: 0, 4: 0};
    dragDropAnswers = {safe: [], risky: [], dangerous: []};
    dragDropSubmitted = false;
    congratulationsShown = false;
    
    // Reset UI
    document.querySelectorAll('.level-tab').forEach((tab, index) => {
        tab.classList.remove('completed');
        if (index > 0) {
            tab.classList.add('locked');
        }
    });
    
    // Reset educational slides for all levels
    const level1Image = document.getElementById('level1Slide1Image');
    const level2Image = document.getElementById('level2Slide1Image');
    const level3Image = document.getElementById('level3Slide1Image');
    const level4Image = document.getElementById('level4Slide1Image');
    
    if (level1Image) {
        level1Image.innerHTML = 'Shto foto këtu';
        level1Image.className = 'educational-image-placeholder';
    }
    if (level2Image) {
        level2Image.innerHTML = 'Shto foto këtu';
        level2Image.className = 'educational-image-placeholder';
    }
    if (level3Image) {
        level3Image.innerHTML = 'Shto foto këtu';
        level3Image.className = 'educational-image-placeholder';
    }
    if (level4Image) {
        level4Image.innerHTML = 'Shto foto këtu';
        level4Image.className = 'educational-image-placeholder';
    }
    
    // Show title slide again
    document.querySelectorAll('.level-intro-screen, .question-screen, .level-complete-screen, .final-results-screen, .educational-slide, #introSlides')
        .forEach(screen => screen.classList.remove('active'));
    
    document.getElementById('titleSlideContainer').classList.add('active');
    document.getElementById('titleSlide').classList.add('active');
    
    // Show congratulations popup after 3 seconds
    setTimeout(() => {
        showCongratulationsPopup(0);
    }, 3000);
}

// Hide/show mobile logos based on screen size
function handleMobileLayout() {
    const mobileLogos = document.querySelector('.mobile-logos');
    const desktopLeftLogo = document.querySelector('.logo-left');
    const desktopRightLogo = document.querySelector('.logo-right');
    
    if (window.innerWidth <= 768) {
        mobileLogos.style.display = 'flex';
        desktopLeftLogo.style.display = 'none';
        desktopRightLogo.style.display = 'none';
    } else {
        mobileLogos.style.display = 'none';
        desktopLeftLogo.style.display = 'flex';
        desktopRightLogo.style.display = 'flex';
    }
}

// Initial call
handleMobileLayout();

// Listen for window resize
window.addEventListener('resize', handleMobileLayout);

// -----------------------------------------------
function playFeedbackSound(feedback, emoji = '') {
    let soundId;
    
    if (feedback.includes("Përgjigja më e mirë") || feedback.includes("🏆")) {
        soundId = "excellentAnswerSound";
    } else if (feedback.includes("Përgjigje e mirë") || feedback.includes("Fillim i mirë")) {
        soundId = "goodAnswerSound";
    } else if (feedback.includes("Përgjigje e rrezikshme") || feedback.includes("Përgjigje e keqe") || feedback.includes("Përgjigje shumë e rrezikshme")) {
        soundId = "badAnswerSound";
    } else {
        // Default fallback based on points if no text match
        const popupTitle = document.getElementById('popupTitle').textContent;
        if (popupTitle.includes("Shkëlqyeshëm") || emoji.includes("🏆")) {
            soundId = "excellentAnswerSound";
        } else if (popupTitle.includes("Mirë") || emoji.includes("👍")) {
            soundId = "goodAnswerSound";
        } else {
            soundId = "badAnswerSound";
        }
    }
    
    if (soundId) {
        const sound = document.getElementById(soundId);
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => {
                console.log("Audio play failed:", e);
            });
        }
    }
}

function playMessageSound() {
    const sound = document.getElementById('messageSound');
    if (sound) {
        console.log("Playing sound for chat message");
        sound.currentTime = 0;
        sound.play().catch(e => {
            console.log("Audio play failed:", e);
        });
    } else {
        console.log("No sound element found with id 'messageSound'");
    }
}

// Function to initialize chat with sounds
function initializeChatWithSound() {
    const chatContainer = document.querySelector('.chat-container');
    if (!chatContainer || chatSoundPlayed) return;
    
    const rows = chatContainer.querySelectorAll('.msg-row');
    if (rows.length === 0) return;
    
    // Reset all rows to hidden initially
    rows.forEach(row => {
        row.style.opacity = '0';
        row.style.display = 'flex';
    });
    
    // Set flag to prevent multiple plays
    chatSoundPlayed = true;
    
    // Animate each row with sound
    rows.forEach((row, index) => {
        const delay = index * 1000; // 1 second between messages
        
        setTimeout(() => {
            // Play sound for each message
            playMessageSound();
            
            // Show the message
            row.style.opacity = '1';
            row.style.transform = 'translateY(0)';
            row.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        }, delay);
    });
}

// -----------------------------------------------

window.addEventListener('click', () => {
  const sound = document.getElementById('msg-sound');
  const rows = document.querySelectorAll('.msg-row');
  
  // Only run once
  if (window.chatStarted) return;
  window.chatStarted = true;

  rows.forEach((row, index) => {
    const delay = index * 2200; // Matches human reading speed
    
    setTimeout(() => {
      row.style.display = 'flex';
      // Interaction has happened, so sound is now allowed
      sound.currentTime = 0;
      sound.play().catch(e => console.log("Audio blocked until next click"));
    }, delay);
  });
}, { once: true }); // Automatically removes listener after first click

// A function to show congratulations popup
function showCongratulationsPopup(level) {
    const overlay = document.getElementById('congratulationsOverlay');
    const popup = document.getElementById('congratulations');
    
    let html = '';
    
    if (level === 0) {
        // Initial popup
        html = `
            <h2><i class="fas fa-trophy trophy"></i> Hero dixhital!</h2>
            <p>Kaloni të gjitha nivelet për t'u bërë hero dixhital</p>
            <p>LE TË FILLOJMË SFIDAT DIXHITALE</p>
            <button class="start-btn" id="startChallengesBtn">Fillo!</button>
        `;
    } else if (level >= 1 && level <= 4) {
        const levelTitles = [
            "Komunikimi i sigurt",
            "Ruaj të dhënat personale", 
            "Gjurma ime dixhitale",
            "Vendimi etik dixhital"
        ];
        
        if (level < 4) {
            html = `
                <h2><i class="fas fa-trophy trophy"></i> Hero dixhital!</h2>
                <p><i class="fas fa-star"></i> Urime! E përfunduat Nivelin ${level}: ${levelTitles[level-1]}</p>
                <p>VAZHDO ME SFIDAT DIXHITALE NË NIVELIN ${level+1}</p>
                <button class="start-btn" id="continueChallengesBtn">Vazhdo me sfidat!</button>
            `;
        } else {
            html = `
                <h2><i class="fas fa-trophy trophy"></i> Hero dixhital!</h2>
                <p><i class="fas fa-star"></i> Urime! I kaluat të gjitha sfidat dixhitale dhe tani jeni një hero i vërtetë dixhital!</p>
                <button class="start-btn" id="restartChallengesBtn">Fillo nga fillimi</button>
            `;
        }
    }
    
    popup.innerHTML = html;
    overlay.style.display = 'flex';
    
    // Setup button event listeners immediately
    const startBtn = document.getElementById('startChallengesBtn');
    const continueBtn = document.getElementById('continueChallengesBtn');
    const restartBtn = document.getElementById('restartChallengesBtn');
    
    if (startBtn) {
        // Remove any existing listeners first
        const newStartBtn = startBtn.cloneNode(true);
        startBtn.parentNode.replaceChild(newStartBtn, startBtn);
        
        newStartBtn.addEventListener('click', () => {
            overlay.style.display = 'none';
            // Show Level 1 intro slides
            showIntroSlides();
        });
    }
    
    if (continueBtn) {
        // Remove any existing listeners first
        const newContinueBtn = continueBtn.cloneNode(true);
        continueBtn.parentNode.replaceChild(newContinueBtn, continueBtn);
        
        newContinueBtn.addEventListener('click', () => {
            overlay.style.display = 'none';
            if (level < 4) {
                // Show the next level intro directly
                const nextLevel = level + 1;
                hideAllScreens();
                const nextLevelIntro = document.getElementById(`level${nextLevel}Intro`);
                if (nextLevelIntro) {
                    nextLevelIntro.classList.add('active');
                    currentLevel = nextLevel;
                    updateLevelTabs();
                }
            }
        });
    }
    
    if (restartBtn) {
        // Remove any existing listeners first
        const newRestartBtn = restartBtn.cloneNode(true);
        restartBtn.parentNode.replaceChild(newRestartBtn, restartBtn);
        
        newRestartBtn.addEventListener('click', () => {
            overlay.style.display = 'none';
            restartGame();
        });
    }
}

window.addEventListener('resize', function() {
    // Get current intro slide index
    const currentIntroSlideIndex = getCurrentIntroSlideIndex();
    if (currentIntroSlideIndex >= 0) {
        loadIntroSlide(currentIntroSlideIndex);
    }
});

function getCurrentIntroSlideIndex() {
    const counterElement = document.getElementById('introSlideCounter');
    if (!counterElement) return -1;
    
    const counterText = counterElement.textContent;
    const match = counterText.match(/Rrëshqitja (\d+) nga \d+/);
    if (match && match[1]) {
        return parseInt(match[1]) - 1;
    }
    return -1;
}