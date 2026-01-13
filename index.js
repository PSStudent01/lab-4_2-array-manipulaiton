// Task 1: Array Manipulation Basics:

// 1. Create an empty array called shoppingList.
/*
let shoppingList = []
*/

//2. Write a function called addItem that takes an item as a parameter and adds it to the shoppingList array.
// Task2 - 1. Modify the addItem function to only add the item if it is not already in the shoppingList array.
/*
function addItem(item) {
	for (let i=0; i < shoppingList.length; i++){
		if (item === shoppingList[i] ) {
		return;
		} 
	}

shoppingList.push(item)
}

addItem("apple");  // Adds "apple"
addItem("banana"); // Adds "banana"
addItem("cherry");  // Adds "cherry"
addItem("apple");   // Will not add "apple" again
*/


//3. Write a function called removeLastItem that removes the last item from the shoppingList array.

/*
function removeLastItem() {
	shoppingList.pop()	
}

removeLastItem()
*/


//4. Write a function called displayList that logs all items in the shoppingList array to the console.
/*
function displayList() {
	console.log(shoppingList)
} 

displayList()
*/


// Task 2: Filter and Search an Array
//1. Please see above "Task2 - 1. Modify the addItem..."

//2. Write a function called filterItems that takes a search term as a parameter and returns all items in the shoppingList that contain that search term (case-insensitive).
/*
function filterItems(searchTerm){

	searchTerm = searchTerm.toLowerCase()

	for (let i=0; i < shoppingList.length; i++){
		if (shoppingList[i].toLowerCase() === searchTerm){
			//return shoppingList[i]
			return searchTerm
		} //else{
			//return "no matches found!";	
		//} 
	}

	return "no matches found!";	
}

console.log(filterItems("BANANA")) 
*/

//Task 3: Render the List in the Browser
//1. Create an HTML page with an input field, an “Add Item” button, and an unordered list to display the items. (See 'index.html')

//2. Write a JavaScript function that adds items to the array and updates the displayed list dynamically when the button is clicked.

	let shoppingList = []

	let inputEl = document.querySelector("#itemInput")
	let inputBtnEl = document.querySelector("#addItemBtn")
	let shoppingListEl = document.querySelector("#shoppingList")
	let remInptBtnEl = document.querySelector("#removeItemBtn")


	inputBtnEl.addEventListener("click", updateArrayItems)

	
	function updateArrayItems(){
		shoppingList.push(inputEl.value)
		console.log(shoppingList)
		renderItems()
	}

		function renderItems(){
		  inputEl.value = "";
		  shoppingListEl.innerHTML = ""; //prevents from the entire array to repopulating the rendering ul after "Add Item" is clicked

		  for (i=0; i < shoppingList.length; i++ ){
				let liEl = document.createElement("li")
				liEl.textContent = shoppingList[i]
				shoppingListEl.appendChild(liEl)
		  }

	}


// 3. Write another function that removes the last item and updates the displayed list when a “Remove Last Item” button is clicked.

	remInptBtnEl.addEventListener("click", removeArrayItem)


	function removeArrayItem(){
		shoppingList.pop() //removes the last item from the array AND 
		console.log(shoppingList)
		//removeLastItem()
		renderItems()  //calls the function to remove the last item from the rendered ul, rather than rendering a new value to DOM as it did above
	}

