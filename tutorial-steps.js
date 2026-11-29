export const viewerSteps = [
 {title:"Search products", text:"Type a product name in Hindi, English or Hinglish. Clear the search with the red cross.", target:"#search-input", demo:"search"},
 {title:"Voice search", text:"Tap the microphone and speak a product name. Allow microphone access if asked. This lesson does not activate your microphone.", target:"#mic-btn"},
 {title:"Filter categories", text:"Tap a category chip to narrow the list, or All items to reset.", target:"#category-chips"},
 {title:"View available rates", text:"Tap an expandable product card to see its quantity rates. Single-rate items may show only a calculator.", target:".compact-summary:not([disabled])", demo:"rates"},
 {title:"Weight and price calculator", text:"Enter grams or rupees to calculate the other value. The app uses the 1 kg rate when available.", target:".compact-summary:not([disabled])", demo:"calculator"},
 {title:"Print the list", text:"Open the store icon and choose Print to print the rate list.", target:"#shop-menu summary"}
];
export const editorSteps = [
 {title:"Enable editing", text:"Open the store icon and choose Edit Mode. In this tutorial, all editing takes place on sample items only.", target:"#shop-menu summary"},
 {title:"Edit a product and its rates", text:"Tap the pencil on a product in edit mode. Try changing the sample name or 1 kg price, then save.", target:".compact-edit", demo:"edit"},
 {title:"Add another quantity rate", text:"Use Add rate inside the product editor, enter a quantity and price, then save.", demo:"rate"},
 {title:"Add a new product", text:"In Edit Mode, choose Add Item from the store menu. Try adding a sample item below.", target:"#shop-menu summary", demo:"add"},
 {title:"Delete a product", text:"Use the delete action and confirm. Practice here without deleting anything from the store.", demo:"delete"},
 {title:"Export and finish", text:"Use Export CSV from the editing menu to export rates. Choose Finish editing when done.", target:"#shop-menu summary"}
];
