var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "worksheet09wks",
  "level": "1",
  "url": "#worksheet09wks",
  "type": "Article",
  "number": "",
  "title": "Engineering Maths 1",
  "body": " Engineering Maths 1   University of Bristol — EMAT10100  Use the printer icon for a copy with working space. Give exact answers unless stated otherwise.    Workshop 9: Taylor series and partial derivatives    Warm-up  Please work in collaboration with your classmates to complete the following exercises. This means sharing ideas and asking each other questions.      Let , which rotates every vector through anticlockwise.    Find the eigenvalues of .    Write the eigenvalues in exponential form. How do they match the rotation?       Suppose that is a matrix with real entries, and that is an eigenvalue of .    What is the other eigenvalue of ?    Find the trace and determinant of .       Let .    Find .    Find .       Practice: Maclaurin Series      Each row of the table below is a function, its Maclaurin series in sigma notation, and the first few terms of that series. Complete the table by writing in each empty box the letter of the expression from this list that belongs there.                    Function Sigma notation First few terms                Analyse: Two Ways to a Limit      Work with a neighbour. One of you does part (a), the other does part (b), and then you compare your answers.     Evaluate the limit above using l'Hôpital's rule.    Evaluate the limit above using the Maclaurin series of .     Which method would you use for the limit below? Use it to evaluate the limit.         Evaluate: Two Estimates      The Maclaurin series of begins . Two students each use just these three terms.   Student A substitutes to estimate .  Student B substitutes to estimate .   A calculator gives and .    Find Student A's estimate.    Find Student B's estimate.    Student B says that using more terms of the series will fix their estimate. Find the next two terms for each student. Is Student B right? Explain in your own words.       Analyse: The Steepest Way Up      Suppose that a hill has height , so its summit is above the point . You are standing on the hill above the point . The map shows contour lines of the hill, labelled with their heights.   A contour map on a grid of unit squares, with x from minus 5.5 to 5.5 and y from minus 4 to 4. Seven ellipses are centred at the origin, each about 1.4 times as wide as it is tall, for heights 99, 95, 91, 87, 83, 79 and 75 from the inside out. The heights 99, 91, 83 and 75 are labelled where the ellipses cross the negative x-axis. The innermost ellipse crosses the x-axis at plus and minus 1 and the outermost at plus and minus 5. A dot at the origin is labelled summit, and a dot at the point (3, 2) lies on the contour for height 83.     Find at .    Find the slope you feel if you walk directly towards the summit.    Find the direction in which the hill is steepest at , and the slope in that direction.    On the map, draw arrows from in the directions of parts (b) and (c). How does each arrow cross the contour line through ? Is walking directly towards the summit the steepest way up?       Challenge: The Exponential of a Matrix      The Maclaurin series of suggests a definition of the exponential of a square matrix :     Let . Find for a number .    Let . Find , and .     Show that is the matrix      What does do to vectors?    The same calculation with in place of gives .      "
},
{
  "id": "w9-rotation-twocol",
  "level": "2",
  "url": "#w9-rotation-twocol",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Let , which rotates every vector through anticlockwise.    Find the eigenvalues of .    Write the eigenvalues in exponential form. How do they match the rotation?   "
},
{
  "id": "w9-conjugate-twocol",
  "level": "2",
  "url": "#w9-conjugate-twocol",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Suppose that is a matrix with real entries, and that is an eigenvalue of .    What is the other eigenvalue of ?    Find the trace and determinant of .   "
},
{
  "id": "w9-partials-twocol",
  "level": "2",
  "url": "#w9-partials-twocol",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Let .    Find .    Find .   "
},
{
  "id": "w9-series-tallrows",
  "level": "2",
  "url": "#w9-series-tallrows",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Each row of the table below is a function, its Maclaurin series in sigma notation, and the first few terms of that series. Complete the table by writing in each empty box the letter of the expression from this list that belongs there.                    Function Sigma notation First few terms            "
},
{
  "id": "w9-limit",
  "level": "2",
  "url": "#w9-limit",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Work with a neighbour. One of you does part (a), the other does part (b), and then you compare your answers.     Evaluate the limit above using l'Hôpital's rule.    Evaluate the limit above using the Maclaurin series of .     Which method would you use for the limit below? Use it to evaluate the limit.     "
},
{
  "id": "w9-estimates",
  "level": "2",
  "url": "#w9-estimates",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  The Maclaurin series of begins . Two students each use just these three terms.   Student A substitutes to estimate .  Student B substitutes to estimate .   A calculator gives and .    Find Student A's estimate.    Find Student B's estimate.    Student B says that using more terms of the series will fix their estimate. Find the next two terms for each student. Is Student B right? Explain in your own words.   "
},
{
  "id": "w9-hill-figright",
  "level": "2",
  "url": "#w9-hill-figright",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Suppose that a hill has height , so its summit is above the point . You are standing on the hill above the point . The map shows contour lines of the hill, labelled with their heights.   A contour map on a grid of unit squares, with x from minus 5.5 to 5.5 and y from minus 4 to 4. Seven ellipses are centred at the origin, each about 1.4 times as wide as it is tall, for heights 99, 95, 91, 87, 83, 79 and 75 from the inside out. The heights 99, 91, 83 and 75 are labelled where the ellipses cross the negative x-axis. The innermost ellipse crosses the x-axis at plus and minus 1 and the outermost at plus and minus 5. A dot at the origin is labelled summit, and a dot at the point (3, 2) lies on the contour for height 83.     Find at .    Find the slope you feel if you walk directly towards the summit.    Find the direction in which the hill is steepest at , and the slope in that direction.    On the map, draw arrows from in the directions of parts (b) and (c). How does each arrow cross the contour line through ? Is walking directly towards the summit the steepest way up?   "
},
{
  "id": "w9-challenge",
  "level": "2",
  "url": "#w9-challenge",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  The Maclaurin series of suggests a definition of the exponential of a square matrix :     Let . Find for a number .    Let . Find , and .     Show that is the matrix      What does do to vectors?    The same calculation with in place of gives .   "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
