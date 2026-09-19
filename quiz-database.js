/**
 * ==============================================================================
 * CODEQUEST QUIZ DATABASE FALLBACK MODULE (quiz-database.js)
 * Chinmaya Vidyalaya Tarapur — Programming Quiz Platform
 * ==============================================================================
 * 
 * PURPOSE:
 * Provides a client-side bundle containing the CSV quiz database as a string.
 * This guarantees that when users open `index.html` locally via `file://` protocol
 * (where browser security / CORS prevents `fetch('./quiz-database.csv')`),
 * the application still loads the CSV database seamlessly without errors!
 * 
 * ARCHITECTURE:
 * - `window.QUIZ_DATABASE.rawCSV`: Raw CSV database content with # human comments.
 * - Used as fallback when network fetch is unavailable or blocked by browser security.
 * ==============================================================================
 */

window.QUIZ_DATABASE = window.QUIZ_DATABASE || {};

window.QUIZ_DATABASE.rawCSV = `# ==============================================================================
# CODEQUEST QUIZ DATABASE (CSV FORMAT)
# Chinmaya Vidyalaya Tarapur — Programming Quiz Platform
# ==============================================================================
# id,level,topic,question,code,options,answer,note
1,foundation,JavaScript basics,Which keyword creates a variable that can be updated later?,"","const|let|fixed|value",1,let creates a block-scoped variable whose value may be reassigned.
2,foundation,HTML fundamentals,Which HTML element is used for the largest page heading?,"","<heading>|<head>|<h1>|<title>",2,<h1> represents the top-level heading in a page section.
3,foundation,Python basics,What does this Python code print?,"print(3 * ""hi"")","hi hi hi|hihihi|6|An error",1,"Multiplying a string repeats it, so the text becomes hihihi."
4,foundation,Computational thinking,An algorithm is best described as…,"","A programming language|A step-by-step way to solve a problem|A computer part|A type of website",1,Algorithms are clear instructions for completing a task or solving a problem.
5,foundation,CSS basics,Which CSS property changes the colour of text?,"","font-color|text-colour|color|ink",2,The color property controls the foreground text colour in CSS.
6,foundation,Boolean logic,Which value is a Boolean value?,"","""yes""|42|true|null",2,A Boolean can only be true or false.
7,foundation,Programming concepts,What is a loop useful for?,"","Repeating an instruction|Drawing a web page|Naming a variable|Turning off a computer",0,"Loops run a set of instructions again, often while a condition is true."
8,foundation,Debugging,What is a bug in a program?,"","A feature that works well|An error that causes an unexpected result|A small computer|A type of loop",1,A bug is a mistake or flaw that makes the program behave incorrectly.
9,foundation,Data types,Which data type is most suitable for a whole number like 18?,"","String|Boolean|Integer|Array",2,An integer stores a whole number with no decimal part.
10,foundation,Web basics,What does URL stand for?,"","Universal Reading Link|Uniform Resource Locator|User Result List|Unified Route Language",1,A URL is the address used to locate a resource on the web.
11,foundation,HTTP basics,Which status code usually means 'Not Found'?,"","200|301|404|500",2,404 is the standard HTTP status code when a resource cannot be found.
12,foundation,Variables,Which type can hold a sequence of characters?,"","Integer|String|Boolean|Object",1,Strings are used to store text.
13,foundation,Debugging,What tool helps inspect a web page's DOM and styles?,"","Browser DevTools|Text editor|FTP client|Email",0,"Browser DevTools provide inspectors, consoles and network debugging."
14,foundation,Algorithms,Which term describes breaking a problem into smaller pieces?,"","Compilation|Refactoring|Decomposition|Inheritance",2,Decomposition simplifies complex problems by dividing them into manageable tasks.
15,explorer,JavaScript arrays,What is the result of this expression?,"[2, 4, 6].length","2|3|6|12",1,The length property counts how many items are in the array.
16,explorer,Python conditionals,What will the code print?,"score = 76
if score >= 75:
    print(""Pass"")
else:
    print(""Try again"")","Pass|Try again|76|Nothing",0,Because 76 is at least 75 the first branch runs.
17,explorer,Functions,Why do programmers create functions?,"","To group reusable instructions|To make files bigger|To avoid variables|To turn code into HTML",0,Functions package a useful task so it can be called whenever needed.
18,explorer,HTML semantics,Which element best represents the main content of a page?,"","<main>|<div>|<body>|<section>",0,<main> marks the dominant content unique to that document.
19,explorer,Loops,How many times does this loop run?,"for (let index = 0; index < 4; index++) {
  console.log(index);
}","3|4|5|It never stops",1,The index takes the values 0 1 2 and 3—four runs in total.
20,explorer,Binary,What is binary 1010 in decimal?,"","8|10|12|14",1,1010 is 8 + 2 which equals 10 in decimal.
21,explorer,JavaScript methods,Which array method adds an item to the end of an array?,"","pop()|shift()|push()|slice()",2,push() appends one or more items to an array.
22,explorer,Problem solving,What is a good first step before coding a larger project?,"","Write every line quickly|Plan the problem and break it into parts|Choose the longest variable names|Search for a finished project to copy",1,Breaking a problem into smaller tasks makes it much easier to design and test.
23,explorer,CSS layout,Which CSS layout system is especially useful for rows and columns?,"","Grid|Opacity|Border|Transform",0,CSS Grid is designed for two-dimensional page layouts.
24,explorer,Python lists,Which line creates a Python list?,"","names = (""Asha"", ""Ravi"")|names = {""Asha"", ""Ravi""}|names = [""Asha"", ""Ravi""]|names = ""Asha, Ravi""",2,Square brackets create a list in Python.
25,explorer,Asynchronous JS,Which pattern helps manage async code in modern JavaScript?,"","Callbacks|Promises|Goto|Macros",1,Promises (and async/await) make it easier to sequence asynchronous work.
26,explorer,CSS selectors,Which selector targets elements by id?,"",".class|#id|*|:hover",1,An id selector begins with # and matches the element with that id.
27,explorer,Data structures,Which structure stores key/value pairs in JavaScript?,"","Array|Object|Set|Tuple",1,Objects map string keys to values; Maps are an alternative for arbitrary keys.
28,explorer,Testing,What is a unit test for?,"","To test a small unit of code|To test entire system|To style CSS|To deploy",0,Unit tests check individual functions or modules in isolation.
29,challenger,JavaScript equality,What is logged by this code?,"console.log(""5"" === 5);","true|false|5|An error",1,"Strict equality compares both value and type, and these types are different."
30,challenger,Algorithms,Which search strategy checks the middle of a sorted list first?,"","Linear search|Binary search|Bubble sort|Recursion",1,Binary search halves the remaining sorted range after each comparison.
31,challenger,Python strings,What does this expression evaluate to?,"""Tarapur""[2:5]","""rap""|""rapu""|""Tar""|""apur""",0,"A slice includes index 2 up to, but not including, index 5."
32,challenger,Big O notation,What does O(1) usually describe?,"","Constant time|One line of code|A one-item array|A slow algorithm",0,Constant-time work stays about the same as the input size grows.
33,challenger,JavaScript scope,Which keyword creates a block-scoped variable that cannot be reassigned?,"","var|let|const|static",2,const is block-scoped and prevents reassignment of the variable binding.
34,challenger,Databases,Which SQL command reads data from a table?,"","GET|SELECT|FETCH|OPEN",1,SELECT queries rows and columns from a database table.
35,challenger,Recursion,What is essential in a recursive function?,"","A base case|A global variable|A while loop|An HTML tag",0,A base case stops the function from calling itself forever.
36,challenger,Objects,How would you access the value of the name property?,"const student = { name: ""Ira"", grade: 9 };","student(name)|student[name]|student.name|name.student",2,Dot notation reads a named property from an object.
37,challenger,Security basics,What is the safest way to manage a password?,"","Share it with teammates|Use a short memorable word|Store it in a trusted password manager|Put it in source code",2,A password manager can create and store strong unique passwords safely.
38,challenger,Debugging,What is the most useful first response to an unexpected error message?,"","Ignore it and keep coding|Read it carefully and isolate the failing step|Delete random lines|Restart without checking",1,Error messages and a small reproducible example are valuable debugging clues.
39,challenger,Optimisation,Which approach improves algorithm performance by reducing repeated work?,"","Memoization|Recursion|Compilation|Inlining",0,Memoization caches previous results to avoid repeated expensive calls.
40,challenger,Security,What's an important practice to protect user passwords?,"","Store plaintext|Hash and salt|Email them|Log them to console",1,Hashing with a salt secures passwords against simple leaks.
41,challenger,Datatypes,Which JavaScript value represents absence of value?,"","0|null|undefined|NaN",1,null is a deliberate absence value; undefined indicates uninitialized.
42,challenger,Algorithms,Which algorithm sorts by repeatedly swapping adjacent out-of-order items?,"","Quick sort|Merge sort|Bubble sort|Heap sort",2,Bubble sort repeatedly steps through the list and swaps adjacent items.
`;
