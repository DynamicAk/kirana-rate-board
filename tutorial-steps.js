const step=(target,enTitle,enText,hiTitle,hiText)=>({target,en:[enTitle,enText],hi:[hiTitle,hiText]});
export const viewerSteps=[
step("#search-input","Search products","Type a product name in Hindi, English or Hinglish. Use the red cross to clear the search.","सामान खोजें","सामान का नाम हिंदी, अंग्रेजी या हिंग्लिश में लिखें। खोज हटाने के लिए लाल क्रॉस दबाएँ।"),
step("#mic-btn","Voice search","Tap the microphone and speak the product name. Allow microphone access if asked.","बोलकर खोजें","माइक्रोफोन दबाएँ और सामान का नाम बोलें। जरूरत पड़ने पर माइक्रोफोन की अनुमति दें।"),
step("#category-chips","Filter categories","Choose a category to filter products. Choose All items to see everything.","श्रेणी चुनें","किसी श्रेणी पर दबाकर उसका सामान देखें। सब सामान देखने के लिए All items चुनें।"),
step(".compact-summary:not([disabled])","View rates","Tap an expandable product to see available quantity rates.","कीमत देखें","अलग-अलग मात्रा की कीमत देखने के लिए खुलने वाले सामान पर दबाएँ।"),
step(".compact-summary:not([disabled])","Weight and price calculator","Open a weight-based product and enter grams or rupees. The 1 kg rate is preferred when available.","वजन और कीमत निकालें","वजन वाले सामान को खोलें और ग्राम या रुपये लिखें। उपलब्ध होने पर 1 किलो की कीमत से हिसाब होगा।"),
step("#shop-menu summary","Print the list","Open the store menu and select Print.","सूची प्रिंट करें","स्टोर का मेनू खोलें और Print चुनें।")
];
export const editorSteps=[
step("#shop-menu summary","Edit Mode","You are already in Edit Mode. Use the pencil to edit products.","बदलाव का मोड","आप अभी Edit Mode में हैं। सामान बदलने के लिए पेंसिल दबाएँ।"),
step(".compact-edit","Edit product and price","Tap the pencil, change the name or rates, then save.","नाम और कीमत बदलें","पेंसिल दबाएँ, नाम या कीमत बदलें और Save दबाएँ।"),
step(".compact-edit","Add quantity rates","Open the product editor, choose Add rate, enter quantity and price, then save.","नई मात्रा की कीमत जोड़ें","पेंसिल दबाएँ, Add rate चुनें, मात्रा और कीमत लिखें और Save दबाएँ।"),
step("#shop-menu summary","Add product","Open the store menu and choose Add Item. Edit the new product details.","नया सामान जोड़ें","स्टोर मेनू खोलें और Add Item चुनें। नए सामान की जानकारी भरें।"),
step(".compact-edit","Delete a product","Expand a product in Edit Mode, choose Delete and confirm only if you intend to remove it for everyone.","सामान हटाएँ","Edit Mode में सामान खोलें और Delete चुनें। सभी के लिए हटाना हो तभी पुष्टि करें।"),
step("#shop-menu summary","Export and finish","Open the store menu, choose Export CSV to download the list or Finish editing to return to View Mode.","सूची डाउनलोड करें और बदलाव बंद करें","स्टोर मेनू में Export CSV चुनकर सूची डाउनलोड करें या Finish editing दबाकर View Mode में जाएँ।")
];
