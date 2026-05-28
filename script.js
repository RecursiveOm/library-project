let books = [

["THE HIDDEN SECRETS", "RAJA BABU", "SCIENCE",
"This book talks about hidden mysteries", ""],

["ATOMIC HABITS", "JAMES CLEAR", "SELF-IMPROVEMENT",
"This book teaches small daily improvements", ""],

["RICH DAD POOR DAD", "ROBERT KIYOSAKI", "FINANCE",
"This book teaches money management", ""],

["THE ALCHEMIST", "PAULO COELHO", "FICTION",
"This book is about following dreams", ""],

["IKIGAI", "HECTOR GARCIA", "MOTIVATION",
"This book explains purpose of life", ""],

["THINK AND GROW RICH", "NAPOLEON HILL", "SUCCESS",
"This book teaches mindset for success", ""],

["DEEP WORK", "CAL NEWPORT", "PRODUCTIVITY",
"This book teaches focused working", ""],

["THE POWER OF NOW", "ECKHART TOLLE", "SPIRITUAL",
"This book explains living in present", ""],

["DO EPIC SHIT", "ANKUR WARIKOO", "MOTIVATION",
"This book gives life lessons", ""],

["PSYCHOLOGY OF MONEY", "MORGAN HOUSEL", "FINANCE",
"This book explains behavior with money", ""],

["CAN'T HURT ME", "DAVID GOGGINS", "MOTIVATION",
"This book teaches mental toughness", ""],

["THE MONK WHO SOLD HIS FERRARI", "ROBIN SHARMA", "SPIRITUAL",
"This book teaches balanced life", ""],

["ZERO TO ONE", "PETER THIEL", "BUSINESS",
"This book explains startups and innovation", ""],

["START WITH WHY", "SIMON SINEK", "LEADERSHIP",
"This book teaches importance of purpose", ""],

["THE 5 AM CLUB", "ROBIN SHARMA", "SELF-IMPROVEMENT",
"This book promotes morning routines", ""],

["HOW TO WIN FRIENDS", "DALE CARNEGIE", "COMMUNICATION",
"This book improves people skills", ""],

["THE SUBTLE ART", "MARK MANSON", "SELF-HELP",
"This book teaches practical thinking", ""],

["SAPIENS", "YUVAL NOAH HARARI", "HISTORY",
"This book explains human evolution", ""],

["HOMO DEUS", "YUVAL NOAH HARARI", "FUTURE",
"This book discusses future humanity", ""],

["THE INTELLIGENT INVESTOR", "BENJAMIN GRAHAM", "FINANCE",
"This book teaches value investing", ""],

["REWORK", "JASON FRIED", "BUSINESS",
"This book gives modern business advice", ""],

["THE LEAN STARTUP", "ERIC RIES", "STARTUP",
"This book explains startup growth", ""],

["WINGS OF FIRE", "A.P.J ABDUL KALAM", "BIOGRAPHY",
"This book tells Kalam's journey", ""],

["IGNITED MINDS", "A.P.J ABDUL KALAM", "INSPIRATION",
"This book inspires young minds", ""],

["THE WARREN BUFFET WAY", "ROBERT HAGSTROM", "INVESTING",
"This book explains Buffett strategies", ""],

["ELON MUSK", "ASHLEE VANCE", "BIOGRAPHY",
"This book tells Elon Musk's life", ""],

["STEVE JOBS", "WALTER ISAACSON", "BIOGRAPHY",
"This book explains Steve Jobs journey", ""],

["THE GREAT GATSBY", "F. SCOTT FITZGERALD", "CLASSIC",
"This book explores wealth and dreams", ""],

["1984", "GEORGE ORWELL", "DYSTOPIAN",
"This book warns about dictatorship", ""],

["TO KILL A MOCKINGBIRD", "HARPER LEE", "CLASSIC",
"This book teaches justice and morality", ""]

];

function book(Name, Author, type, content, id,y) {

    this.name = Name;
    this.author = Author;
    this.type = type;
    this.content = content;
    this.id = id;
    books[y][4]=id;

    let btn = document.createElement("button");

    btn.innerText = "";

    document.body.appendChild(btn);

    btn.id = this.id;

    btn.innerText += `Name:${this.name}\n Author:${this.author}\n Category:${this.type}\n\n`;

    btn.addEventListener("click", function () {

        callingbro(id);

    });

}
if(window.location.pathname.includes("index.html")){
    let y = -1;

    for (let name of books) {

        y++;

        new book(
            name[0],
            name[1],
            name[2],
            name[3],
            crypto.randomUUID(),
            y
        );

    }
}

function callingnewpage(index){

    localStorage.setItem("bookIndex", index);

    window.location.href = "page2.html";

}

function callingbro(id) {

    

    console.log("Button has been clicked beta");
    
    let k=-1;

    for(let names of books){
        k++;
        if(names[4]==id){
            
            callingnewpage(k);



        }

}


}

