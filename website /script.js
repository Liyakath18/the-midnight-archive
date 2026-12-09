/*
   THE MIDNIGHT ARCHIVE
   Book collection and page navigation
*/

/*
   Each book has:
   1. Title
   2. Author
   3. About the book
   4. What it offers
   5. Main themes
   6. Who may enjoy it
*/

const collections = {

    fiction: {
        number: "COLLECTION 01",
        title: "Fiction",
        description: "Stories beyond imagination.",
        books: [
            ["The Great Gatsby", "F. Scott Fitzgerald",
                "A mysterious millionaire throws extravagant parties while chasing a love from his past.",
                "A look at ambition, wealth, obsession and the American Dream.",
                "Love, wealth, class, illusion and ambition.",
                "Readers interested in classic literature and human relationships."],

            ["To Kill a Mockingbird", "Harper Lee",
                "A young girl observes her community as her father takes on a difficult court case.",
                "Encourages reflection on justice, empathy and standing up for what is right.",
                "Prejudice, childhood, morality and justice.",
                "Readers who enjoy meaningful stories about society."],

            ["The Alchemist", "Paulo Coelho",
                "A young shepherd travels in search of a treasure and discovers lessons along the way.",
                "Encourages readers to explore their dreams and personal purpose.",
                "Destiny, courage, dreams and self-discovery.",
                "Readers who enjoy inspirational journeys."],

            ["The Kite Runner", "Khaled Hosseini",
                "A story of friendship, childhood, betrayal and the possibility of redemption.",
                "Explores the lasting effects of choices and the importance of forgiveness.",
                "Friendship, guilt, family and redemption.",
                "Readers comfortable with emotional and serious themes."],

            ["1984", "George Orwell",
                "A man lives under an oppressive government that attempts to control every part of society.",
                "Introduces readers to questions about power, truth and personal freedom.",
                "Surveillance, propaganda, freedom and control.",
                "Readers interested in dystopian fiction and politics."],

            ["Animal Farm", "George Orwell",
                "Farm animals rebel against their human owner, hoping to create a fair society.",
                "Shows how power can change people and corrupt good intentions.",
                "Power, equality, leadership and corruption.",
                "Readers looking for a short political allegory."],

            ["The Book Thief", "Markus Zusak",
                "A young girl finds comfort in books while living in Germany during the Second World War.",
                "Shows how stories, kindness and human connection can survive difficult times.",
                "War, friendship, courage and the power of words.",
                "Readers who enjoy historical and emotional fiction."],

            ["Life of Pi", "Yann Martel",
                "A young boy survives a shipwreck and finds himself sharing a lifeboat with a tiger.",
                "Explores survival, belief, imagination and the way stories shape our lives.",
                "Faith, survival, nature and storytelling.",
                "Readers who enjoy unusual adventures and symbolism."],

            ["The Catcher in the Rye", "J. D. Salinger",
                "A teenager wanders through New York while struggling with growing up and belonging.",
                "Offers a personal look at adolescence, loneliness and identity.",
                "Growing up, alienation, identity and innocence.",
                "Readers interested in character-driven stories."],

            ["The Little Prince", "Antoine de Saint-Exupéry",
                "A pilot meets a mysterious young traveller who shares stories from distant planets.",
                "Reminds readers to value friendship, imagination and the things that matter.",
                "Love, friendship, childhood and human nature.",
                "Readers of all ages who enjoy thoughtful short stories."]
        ]
    },

    romance: {
        number: "COLLECTION 02",
        title: "Romance",
        description: "Stories of love and connection.",
        books: [
            ["Pride and Prejudice", "Jane Austen",
                "Elizabeth Bennet navigates family expectations, first impressions and an unexpected romance.",
                "Explores how pride, assumptions and social expectations affect relationships.",
                "Love, class, family and personal growth.",
                "Readers who enjoy classic romance and witty dialogue."],

            ["The Notebook", "Nicholas Sparks",
                "An elderly man reads a love story that has shaped his life.",
                "Explores devotion, memory and the lasting power of love.",
                "Love, memory, commitment and time.",
                "Readers who enjoy emotional romantic stories."],

            ["Me Before You", "Jojo Moyes",
                "A young woman takes a job caring for a man whose life has changed dramatically.",
                "Raises questions about independence, compassion and personal choice.",
                "Love, disability, choice and personal growth.",
                "Readers who enjoy emotional contemporary fiction."],

            ["The Fault in Our Stars", "John Green",
                "Two teenagers meet at a support group and develop a meaningful relationship.",
                "Explores love, hope, humour and finding meaning in difficult circumstances.",
                "Love, illness, friendship and mortality.",
                "Readers who enjoy emotional young-adult fiction."],

            ["Jane Eyre", "Charlotte Brontë",
                "An orphaned young woman grows into an independent adult while searching for love and belonging.",
                "Offers a story about independence, dignity and emotional strength.",
                "Love, identity, class and independence.",
                "Readers who enjoy classic novels and strong characters."],

            ["The Love Hypothesis", "Ali Hazelwood",
                "A young researcher enters a pretend relationship that becomes more complicated than expected.",
                "Mixes workplace life, humour and the unexpected side of relationships.",
                "Romance, academia, trust and ambition.",
                "Readers who enjoy light contemporary romance."],

            ["Eleanor & Park", "Rainbow Rowell",
                "Two teenagers from different backgrounds form a connection through music and books.",
                "Explores first love, belonging and the difficulties of growing up.",
                "First love, family, identity and friendship.",
                "Readers who enjoy young-adult romance."],

            ["The Rosie Project", "Graeme Simsion",
                "A university professor creates a questionnaire to find a suitable partner.",
                "Offers humour and a fresh perspective on relationships and human connection.",
                "Love, communication, acceptance and individuality.",
                "Readers who enjoy funny and unconventional romance."],

            ["Persuasion", "Jane Austen",
                "Anne Elliot encounters a former love years after circumstances separated them.",
                "Explores second chances, patience and the passage of time.",
                "Regret, love, family and social expectations.",
                "Readers who enjoy quieter, mature romantic stories."],

            ["Normal People", "Sally Rooney",
                "Two young people move through school, university and relationships while remaining connected.",
                "Explores communication, vulnerability and complicated relationships.",
                "Love, class, identity and emotional intimacy.",
                "Readers interested in realistic contemporary relationships."]
        ]
    },

    mystery: {
        number: "COLLECTION 03",
        title: "Mystery & Thriller",
        description: "Secrets, suspense and surprises.",
        books: [
            ["And Then There Were None", "Agatha Christie",
                "Ten strangers arrive on an isolated island, where a mysterious sequence of events begins.",
                "Challenges readers to follow clues and question every character.",
                "Suspense, guilt, justice and deception.",
                "Readers who enjoy classic detective mysteries."],

            ["The Murder of Roger Ackroyd", "Agatha Christie",
                "A village doctor becomes involved in investigating the death of a wealthy local man.",
                "Demonstrates clever mystery construction and the importance of small details.",
                "Secrets, suspicion, evidence and deception.",
                "Readers who enjoy traditional detective fiction."],

            ["The Girl with the Dragon Tattoo", "Stieg Larsson",
                "A journalist and a talented investigator examine a disappearance connected to a wealthy family.",
                "Combines investigative mystery with social commentary.",
                "Secrets, crime, family and corruption.",
                "Readers who enjoy detailed crime investigations."],

            ["Gone Girl", "Gillian Flynn",
                "A woman disappears, and suspicion begins to fall on her husband.",
                "Explores unreliable perspectives and the gap between public image and private life.",
                "Marriage, manipulation, identity and deception.",
                "Readers who enjoy psychological thrillers."],

            ["The Silent Patient", "Alex Michaelides",
                "A therapist becomes fascinated by a woman who has stopped speaking after a shocking event.",
                "Builds suspense through psychology, secrets and unexpected revelations.",
                "Trauma, silence, obsession and truth.",
                "Readers who enjoy modern psychological mysteries."],

            ["The Hound of the Baskervilles", "Arthur Conan Doyle",
                "Sherlock Holmes investigates a mysterious family legend surrounding a deadly hound.",
                "Introduces classic detective reasoning and atmospheric suspense.",
                "Logic, fear, family history and mystery.",
                "Readers who enjoy Sherlock Holmes adventures."],

            ["Murder on the Orient Express", "Agatha Christie",
                "A murder aboard a luxury train leaves detective Hercule Poirot with a carriage full of suspects.",
                "Shows how observation and reasoning can uncover hidden connections.",
                "Justice, motive, morality and deduction.",
                "Readers who enjoy classic puzzle mysteries."],

            ["The Da Vinci Code", "Dan Brown",
                "A professor follows a trail of clues involving art, symbols and historical mysteries.",
                "Combines fast-paced adventure with puzzles and historical references.",
                "Symbols, religion, history and secret societies.",
                "Readers who enjoy puzzle-driven thrillers."],

            ["Sherlock Holmes", "Arthur Conan Doyle",
                "A collection of detective adventures featuring the brilliant Sherlock Holmes and Dr. Watson.",
                "Introduces observation, logical thinking and classic detective storytelling.",
                "Deduction, evidence, crime and friendship.",
                "Readers looking for shorter detective stories."],

            ["The Woman in the Window", "A. J. Finn",
                "A woman who rarely leaves her home believes she has witnessed a crime across the street.",
                "Explores perception, memory and the uncertainty of what we see.",
                "Isolation, fear, memory and suspicion.",
                "Readers who enjoy suspenseful psychological fiction."]
        ]
    },

    fantasy: {
        number: "COLLECTION 04",
        title: "Fantasy",
        description: "Enter worlds beyond reality.",
        books: [
            ["The Hobbit", "J. R. R. Tolkien",
                "Bilbo Baggins leaves his comfortable home and joins a company of dwarves on an unexpected adventure.",
                "Offers a welcoming introduction to fantasy, adventure and courage.",
                "Adventure, friendship, bravery and greed.",
                "Readers new to fantasy and magical adventures."],

            ["The Fellowship of the Ring", "J. R. R. Tolkien",
                "A young hobbit begins a dangerous journey to protect a powerful ring.",
                "Introduces a richly imagined world of cultures, history and friendship.",
                "Good versus evil, courage, loyalty and sacrifice.",
                "Readers who enjoy detailed fantasy worlds."],

            ["Harry Potter and the Philosopher's Stone", "J. K. Rowling",
                "A young boy discovers he is a wizard and begins his education at Hogwarts.",
                "Offers an accessible introduction to magical adventure and friendship.",
                "Belonging, friendship, courage and discovery.",
                "Readers of all ages who enjoy magical stories."],

            ["The Lion, the Witch and the Wardrobe", "C. S. Lewis",
                "Four children enter a magical land through a wardrobe and discover a kingdom under a spell.",
                "Explores courage, loyalty and the wonder of imaginary worlds.",
                "Good versus evil, sacrifice, family and courage.",
                "Readers who enjoy classic fantasy and fairy tales."],

            ["A Game of Thrones", "George R. R. Martin",
                "Powerful families struggle for control of a kingdom while a larger danger approaches.",
                "Offers a complex world filled with political conflict and difficult choices.",
                "Power, loyalty, politics and ambition.",
                "Readers comfortable with mature themes and complex fantasy."],

            ["The Name of the Wind", "Patrick Rothfuss",
                "A gifted young man recounts the events that shaped his life and reputation.",
                "Combines storytelling, music, magic and a detailed fictional world.",
                "Knowledge, identity, memory and ambition.",
                "Readers who enjoy character-focused epic fantasy."],

            ["The Golden Compass", "Philip Pullman",
                "A young girl travels through unfamiliar worlds while uncovering a powerful mystery.",
                "Encourages curiosity and explores freedom, authority and discovery.",
                "Adventure, truth, freedom and growing up.",
                "Readers who enjoy imaginative fantasy adventures."],

            ["Eragon", "Christopher Paolini",
                "A farm boy discovers a dragon egg and becomes part of an ancient conflict.",
                "Offers a traditional fantasy journey with dragons, magic and adventure.",
                "Destiny, responsibility, courage and friendship.",
                "Readers who enjoy classic dragon fantasy."],

            ["The Last Unicorn", "Peter S. Beagle",
                "A unicorn leaves her forest to discover what happened to the rest of her kind.",
                "Offers a thoughtful fairy tale about beauty, loss and wonder.",
                "Identity, mortality, hope and transformation.",
                "Readers who enjoy poetic and reflective fantasy."],

            ["Mistborn", "Brandon Sanderson",
                "A young street thief becomes involved in a plan to challenge a seemingly unbeatable ruler.",
                "Introduces an inventive magic system and a story about resistance.",
                "Power, rebellion, trust and social inequality.",
                "Readers who enjoy action-oriented fantasy."]
        ]
    },

    scifi: {
        number: "COLLECTION 05",
        title: "Science Fiction",
        description: "Explore the unknown.",
        books: [
            ["Dune", "Frank Herbert",
                "A young nobleman becomes caught in a struggle over a desert planet and its valuable resource.",
                "Explores ecology, politics, religion and the consequences of power.",
                "Survival, leadership, environment and destiny.",
                "Readers who enjoy large-scale science-fiction worlds."],

            ["The Martian", "Andy Weir",
                "An astronaut is stranded on Mars and must use science and ingenuity to survive.",
                "Makes problem-solving and scientific thinking exciting and accessible.",
                "Survival, science, resilience and humour.",
                "Readers who enjoy realistic space adventures."],

            ["The Time Machine", "H. G. Wells",
                "An inventor travels far into the future and discovers a changed human civilisation.",
                "Introduces time travel and questions about the future of society.",
                "Time, evolution, class and civilisation.",
                "Readers interested in classic science fiction."],

            ["Frankenstein", "Mary Shelley",
                "A scientist creates a living being and must face the consequences of his experiment.",
                "Raises questions about responsibility, ambition and what makes someone human.",
                "Creation, isolation, responsibility and humanity.",
                "Readers who enjoy classic gothic and science fiction."],

            ["Fahrenheit 451", "Ray Bradbury",
                "In a society where books are forbidden, a fireman begins questioning his role.",
                "Encourages reflection on censorship, knowledge and independent thought.",
                "Books, censorship, technology and freedom.",
                "Readers interested in dystopian stories."],

            ["The Hitchhiker's Guide to the Galaxy", "Douglas Adams",
                "An ordinary man is swept into an absurd adventure across the universe.",
                "Uses humour to explore humanity, science and the ridiculousness of existence.",
                "Space, humour, technology and existence.",
                "Readers who enjoy unusual and funny science fiction."],

            ["Ender's Game", "Orson Scott Card",
                "A gifted child is trained through simulations to prepare for a possible alien conflict.",
                "Explores strategy, leadership and the cost of turning children into soldiers.",
                "Strategy, childhood, war and responsibility.",
                "Readers who enjoy tactical science fiction."],

            ["Ready Player One", "Ernest Cline",
                "A teenager enters a virtual world-wide competition to find a hidden prize.",
                "Explores virtual reality, gaming culture and technology-driven adventure.",
                "Technology, identity, competition and nostalgia.",
                "Readers interested in gaming and digital worlds."],

            ["The War of the Worlds", "H. G. Wells",
                "Human society faces an invasion by beings from another planet.",
                "Explores humanity's vulnerability and the fear of the unknown.",
                "Invasion, survival, technology and society.",
                "Readers who enjoy classic alien-invasion stories."],

            ["Do Androids Dream of Electric Sheep?", "Philip K. Dick",
                "A bounty hunter questions the difference between humans and artificial beings.",
                "Raises deep questions about empathy, identity and artificial intelligence.",
                "Humanity, memory, technology and empathy.",
                "Readers who enjoy philosophical science fiction."]
        ]
    },

    selfhelp: {
        number: "COLLECTION 06",
        title: "Self-Help & Personal Development",
        description: "Ideas for a better you.",
        books: [
            ["Atomic Habits", "James Clear",
                "A practical guide to understanding how small habits shape long-term behaviour.",
                "Offers methods for building useful routines and changing unwanted habits.",
                "Habits, systems, consistency and behaviour.",
                "Readers who want practical ways to improve daily routines."],

            ["Deep Work", "Cal Newport",
                "Explores the value of focused work in a world full of distractions.",
                "Offers ideas for improving concentration and producing meaningful work.",
                "Focus, productivity, attention and skill.",
                "Students and professionals who want better focus."],

            ["The 7 Habits of Highly Effective People", "Stephen R. Covey",
                "A framework for developing personal effectiveness and stronger relationships.",
                "Offers principles for planning, responsibility and collaboration.",
                "Leadership, priorities, relationships and responsibility.",
                "Readers interested in personal and professional development."],

            ["Think and Grow Rich", "Napoleon Hill",
                "A classic personal-success book about ambition, goals and persistence.",
                "Encourages readers to examine their mindset and approach to achievement.",
                "Goals, belief, persistence and success.",
                "Readers interested in classic success literature."],

            ["The Power of Habit", "Charles Duhigg",
                "Explains how habits work and how patterns of behaviour can be changed.",
                "Offers a framework for understanding habit cues, routines and rewards.",
                "Behaviour, routines, change and motivation.",
                "Readers curious about the science of habits."],

            ["How to Win Friends and Influence People", "Dale Carnegie",
                "A guide to communication, relationships and dealing thoughtfully with others.",
                "Offers practical ideas for listening, cooperation and social confidence.",
                "Communication, empathy, influence and relationships.",
                "Readers who want to improve interpersonal skills."],

            ["The Psychology of Money", "Morgan Housel",
                "Explores how personal experiences and emotions influence financial decisions.",
                "Encourages patience and a long-term perspective when thinking about money.",
                "Money, behaviour, risk and decision-making.",
                "Readers interested in financial behaviour and mindset."],

            ["Mindset", "Carol S. Dweck",
                "Explores how beliefs about ability can influence learning and personal growth.",
                "Introduces the difference between fixed and growth-oriented thinking.",
                "Learning, effort, resilience and development.",
                "Students and readers interested in learning and improvement."],

            ["The Subtle Art of Not Giving a F*ck", "Mark Manson",
                "A direct and unconventional look at values, priorities and accepting limitations.",
                "Encourages readers to choose what deserves their attention.",
                "Values, responsibility, priorities and acceptance.",
                "Readers who enjoy informal and challenging self-help writing."],

            ["Can't Hurt Me", "David Goggins",
                "A memoir about overcoming hardship through discipline and mental resilience.",
                "Offers a personal perspective on persistence and confronting limitations.",
                "Discipline, resilience, adversity and determination.",
                "Readers interested in motivational memoirs."]
        ]
    },

    history: {
        number: "COLLECTION 07",
        title: "History",
        description: "Discover stories from the past.",
        books: [
            ["Sapiens", "Yuval Noah Harari",
                "A broad account of the development of humans and human societies.",
                "Offers a big-picture introduction to how culture, cooperation and institutions developed.",
                "Human evolution, culture, society and technology.",
                "Readers curious about human history and civilisation."],

            ["The Diary of a Young Girl", "Anne Frank",
                "The diary of a young girl documenting her life while hiding during the Nazi occupation.",
                "Provides a personal perspective on fear, hope and life during wartime.",
                "War, identity, family and hope.",
                "Readers interested in personal accounts of history."],

            ["Guns, Germs, and Steel", "Jared Diamond",
                "Examines geographical and environmental factors that shaped different societies.",
                "Encourages readers to think about the broad forces behind historical development.",
                "Geography, agriculture, technology and civilisation.",
                "Readers interested in world history and human societies."],

            ["The Silk Roads", "Peter Frankopan",
                "A history of the networks connecting Asia, Europe and the Middle East.",
                "Offers a different perspective on the importance of trade and cultural exchange.",
                "Trade, empires, culture and global connections.",
                "Readers interested in interconnected world history."],

            ["The Wright Brothers", "David McCullough",
                "A biography of the brothers whose experiments helped make powered flight possible.",
                "Shows how curiosity, patience and experimentation contributed to innovation.",
                "Invention, aviation, persistence and science.",
                "Readers interested in biographies and technology."],

            ["A Short History of Nearly Everything", "Bill Bryson",
                "A wide-ranging introduction to the discoveries that shaped our understanding of the universe.",
                "Makes major scientific ideas and discoveries approachable for general readers.",
                "Science, discovery, Earth and the universe.",
                "Readers curious about science and the history of discovery."],

            ["The Rise and Fall of the Third Reich", "William L. Shirer",
                "A detailed historical account of Nazi Germany and its political development.",
                "Offers an extensive examination of dictatorship, war and twentieth-century Europe.",
                "Dictatorship, politics, war and propaganda.",
                "Readers prepared for a detailed and serious history."],

            ["The Story of Civilization", "Will Durant",
                "A large historical series examining societies, ideas and cultural developments.",
                "Offers a broad view of the development of human civilisation.",
                "Culture, philosophy, religion and society.",
                "Readers interested in long-form historical exploration."],

            ["The Lessons of History", "Will and Ariel Durant",
                "A short reflection on patterns and recurring questions across human history.",
                "Encourages readers to connect historical events with human behaviour.",
                "Civilisation, politics, society and human nature.",
                "Readers looking for a concise historical overview."],

            ["The Guns of August", "Barbara W. Tuchman",
                "An account of the events and decisions surrounding the beginning of the First World War.",
                "Shows how diplomacy, planning and miscalculation shaped a major conflict.",
                "War, leadership, diplomacy and decision-making.",
                "Readers interested in modern European history."]
        ]
    },

    philosophy: {
        number: "COLLECTION 08",
        title: "Philosophy",
        description: "Think deeper. Question everything.",
        books: [
            ["Meditations", "Marcus Aurelius",
                "Personal reflections from a Roman emperor on how to live with wisdom and discipline.",
                "Introduces Stoic ideas about self-control, perspective and responsibility.",
                "Stoicism, discipline, mortality and character.",
                "Readers interested in practical ancient philosophy."],

            ["The Republic", "Plato",
                "A philosophical dialogue exploring justice, society and the nature of an ideal state.",
                "Introduces major questions about leadership, education and fairness.",
                "Justice, politics, education and truth.",
                "Readers interested in classical philosophy."],

            ["The Art of War", "Sun Tzu",
                "An ancient Chinese text examining strategy, preparation and conflict.",
                "Offers ideas about planning, awareness and avoiding unnecessary confrontation.",
                "Strategy, leadership, preparation and conflict.",
                "Readers interested in strategy and military history."],

            ["The Prince", "Niccolò Machiavelli",
                "A political work examining how rulers acquire, maintain and use power.",
                "Encourages critical thinking about leadership and political behaviour.",
                "Power, leadership, politics and morality.",
                "Readers interested in political philosophy."],

            ["Beyond Good and Evil", "Friedrich Nietzsche",
                "A philosophical challenge to traditional assumptions about morality and truth.",
                "Encourages readers to question inherited beliefs and values.",
                "Morality, truth, values and human nature.",
                "Readers comfortable with challenging philosophical writing."],

            ["Man's Search for Meaning", "Viktor E. Frankl",
                "A psychiatrist reflects on suffering, survival and the search for meaning.",
                "Explores how purpose and personal responsibility can shape human experience.",
                "Meaning, suffering, resilience and purpose.",
                "Readers interested in psychology and existential questions."],

            ["The Myth of Sisyphus", "Albert Camus",
                "An essay exploring the philosophical problem of life's apparent lack of meaning.",
                "Introduces existential and absurdist questions about human existence.",
                "Absurdism, meaning, freedom and existence.",
                "Readers interested in existential philosophy."],

            ["Letters from a Stoic", "Seneca",
                "A collection of letters discussing wisdom, time, wealth and how to live well.",
                "Offers practical reflections on managing emotions and everyday challenges.",
                "Time, virtue, wealth and self-control.",
                "Readers looking for accessible Stoic reflections."],

            ["The Problems of Philosophy", "Bertrand Russell",
                "An introduction to questions about knowledge, reality and what we can know.",
                "Helps readers explore how philosophical arguments are constructed.",
                "Knowledge, reality, perception and truth.",
                "Readers beginning their study of philosophy."],

            ["The Tao Te Ching", "Lao Tzu",
                "An ancient Chinese text offering short reflections on harmony and the way of life.",
                "Encourages simplicity, balance and thoughtful action.",
                "Taoism, harmony, nature and simplicity.",
                "Readers interested in Eastern philosophy."]
        ]
    }

};


/* PAGE ELEMENTS */

const homePage = document.getElementById("homePage");
const genrePage = document.getElementById("genrePage");
const bookPage = document.getElementById("bookPage");

let currentGenre = null;


/* SHOW THE HOME PAGE */

function showHome() {

    document.body.style.overflow = "";

    homePage.hidden = false;
    genrePage.hidden = true;
    bookPage.hidden = true;

    window.scrollTo(0, 0);
}


/* OPEN A GENRE */

function openGenre(genre) {

    const collection = collections[genre];

    if (!collection) return;

    currentGenre = genre;

    document.body.style.overflow = "";

    homePage.hidden = true;
    bookPage.hidden = true;
    genrePage.hidden = false;

    document.getElementById("genreNumber").textContent =
        collection.number;

    document.getElementById("genreTitle").textContent =
        collection.title;

    document.getElementById("genreDescription").textContent =
        collection.description;

    document.getElementById("bookCount").textContent =
        collection.books.length + " BOOKS";

    const booksGrid = document.getElementById("booksGrid");

    booksGrid.innerHTML = "";

    collection.books.forEach(function(book, index) {

        const card = document.createElement("button");

        card.className = "book-card";

        card.innerHTML = `
            <div class="book-cover">
                <span>THE MIDNIGHT ARCHIVE</span>
                <h3>${book[0]}</h3>
                <p>${book[1]}</p>
            </div>

            <div class="book-info">
                <h3>${book[0]}</h3>
                <p>${book[1]}</p>
            </div>
        `;

        card.addEventListener("click", function() {
            openBook(index);
        });

        booksGrid.appendChild(card);

    });

    window.scrollTo(0, 0);
}


/* OPEN AN INDIVIDUAL BOOK (floating dialogue box) */

function openBook(index) {

    const collection = collections[currentGenre];

    if (!collection) return;

    const book = collection.books[index];

    if (!book) return;

    // the genre page stays visible behind the box
    homePage.hidden = true;
    genrePage.hidden = false;
    bookPage.hidden = false;

    // stop the page behind from scrolling while the box is open
    document.body.style.overflow = "hidden";

    document.getElementById("detailGenre").textContent =
        collection.title.toUpperCase();

    document.getElementById("detailTitle").textContent =
        book[0];

    document.getElementById("detailAuthor").textContent =
        "Written by " + book[1];

    document.getElementById("detailCoverTitle").textContent =
        book[0];

    document.getElementById("detailCoverAuthor").textContent =
        book[1];

    document.getElementById("detailDescription").textContent =
        book[2];

    document.getElementById("detailOffers").textContent =
        book[3];

    document.getElementById("detailThemes").textContent =
        book[4];

    document.getElementById("detailAudience").textContent =
        book[5];

    // always start at the top of the box
    document.querySelector(".modal-box").scrollTop = 0;
}


/* CLOSE THE FLOATING BOX */

function closeBook() {

    bookPage.hidden = true;
    document.body.style.overflow = "";
}


/* THE ESC KEY ALSO CLOSES THE BOX */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !bookPage.hidden) {
        closeBook();
    }
});


/* RETURN TO THE SELECTED GENRE */

function backToCollection() {

    if (currentGenre) {
        openGenre(currentGenre);
    } else {
        showHome();
    }
}
