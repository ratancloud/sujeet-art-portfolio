// English and Hindi strings are kept together so that new entries appear in both languages.
export const phone = '919506472794';
export const profile = 'https://www.instagram.com/sketchartistrj/';
export const categories = [
  ['All works', 'सभी चित्र'], ['Portraits', 'पोर्ट्रेट'], ['Landscapes', 'प्राकृतिक दृश्य'],
  ['Still life', 'स्थिर चित्र'], ['Wall art', 'दीवार चित्र'], ['Wildlife', 'वन्य जीवन'], ['Videos', 'वीडियो']
];

// Silent local video tracks. Each key matches the poster and MP4 filename.
export const videos = {
  'bhu-art-workshop': '0:18',
  'cow-and-sunflowers': '0:06',
  'red-tomato': '0:06'
};

// Descriptive labels for the public Instagram works, not official titles.
export const works = [
  ['bhu-art-workshop', 6, 'reel/DhhBFq6MB9b', ['Painting at BHU','बीएचयू में चित्रकारी'], ['Sujeet painting the university gate at a BHU art workshop','बीएचयू की कला कार्यशाला में विश्वविद्यालय के द्वार का चित्र बनाते सुजीत']],
  ['portrait-in-pink', 1, 'p/Dhe2ee-soQL', ['Portrait in pink','गुलाबी रंग में पोर्ट्रेट'], ['Painted portrait of a woman in pink with long dark hair against a pale background','हल्की पृष्ठभूमि पर गुलाबी कपड़ों में लंबे काले बालों वाली युवती का पोर्ट्रेट']],
  ['peacock', 5, 'p/DhVvztvMi4G', ['Peacock in the greenery','हरियाली के बीच मोर'], ['A blue peacock with a long green train perched among leaves','हरी पत्तियों के बीच बैठा नीला मोर और उसके लंबे हरे पंख']],
  ['river-ghats', 2, 'p/Dc31gQiMO6X', ['At the ghats','घाट पर'], ['Boats on a misty river beside sunlit stone steps','धुंधली नदी में नावें और धूप में नहाई घाट की सीढ़ियाँ']],
  ['charcoal-portrait', 1, 'p/Df1AznqMk5t', ['A study in charcoal','चारकोल पोर्ट्रेट'], ['Charcoal portrait of an older man in a turban, in profile','पगड़ी पहने एक बुज़ुर्ग का चारकोल चित्र']],
  ['village-watercolour', 2, 'p/DgFin19sWpL', ['Village light','गाँव की धूप'], ['Watercolour of a village hut in a clearing surrounded by trees','पेड़ों के बीच गाँव की झोपड़ी का जलरंग चित्र']],
  ['red-tomato', 3, 'reel/DOOEOiEER8R', ['Study in red','लाल रंग का अध्ययन'], ['A single red tomato painted against a deep crimson background','गहरे लाल रंग की पृष्ठभूमि पर एक टमाटर']],
  ['lion-mural', 4, 'reel/DQMrBcTkpnG', ['The resting lion','विश्राम करता शेर'], ['Wall painting of a lion resting beside water','पानी के पास बैठे शेर का दीवार चित्र']],
  ['moored-boats', 2, 'p/Dc31dzHs0bW', ['Moored boats','किनारे की नावें'], ['Blue and green boats tied along a sandy riverbank','रेतीले तट पर बंधी नीली और हरी नावें']],
  ['cow-and-sunflowers', 4, 'reel/DQJ6H3Qkc1p', ['Among sunflowers','सूरजमुखी के बीच'], ['A black and white cow looking over a fence among yellow sunflowers','सूरजमुखी के बीच बाड़ के पीछे से झाँकती गाय']]
];
// The order here also sets the order of the prints in the hero.
// Each language has two headline lines and a short commission prompt.
export const showcase = {
  'portrait-in-pink': [
    ['Painted', 'portraits.', 'Give a hand-painted portrait of someone you love. Send a favourite photo and the date you need it.'],
    ['रंगों में', 'आपका पोर्ट्रेट।', 'किसी अपने को हाथ से बना रंगीन पोर्ट्रेट उपहार में दें। अपनी पसंदीदा फ़ोटो और तारीख भेजें।']
  ],
  'peacock': [
    ['Wildlife', 'paintings.', 'Bring a favourite bird or animal into your home with a custom painting. Ask about acrylic on canvas.'],
    ['प्रकृति के', 'खास रंग।', 'अपने पसंदीदा पक्षी या जानवर की पेंटिंग बनवाएँ। कैनवास पर ऐक्रेलिक पेंटिंग के बारे में पूछें।']
  ],
  'charcoal-portrait': [
    ['Hand-drawn', 'portraits.', 'Turn a favourite photo into a pencil or charcoal sketch of yourself, your partner or your family.'],
    ['हाथ से बने', 'पोर्ट्रेट।', 'अपनी, अपने साथी की या पूरे परिवार की फ़ोटो से पेंसिल या चारकोल स्केच बनवाएँ।']
  ],
  'village-watercolour': [
    ['Watercolour', 'landscapes.', 'Send a photo of your village, garden or favourite view for a watercolour to hang at home.'],
    ['जलरंग में', 'आपका गाँव।', 'अपने गाँव, बगीचे या किसी पसंदीदा जगह की फ़ोटो भेजें और जलरंग में उसका चित्र बनवाएँ।']
  ],
  'lion-mural': [
    ['Wildlife', 'murals.', 'For a custom wildlife mural, send a photo of your wall, its size and your city.'],
    ['दीवार पर', 'वन्य जीवन।', 'अपनी दीवार पर पसंदीदा जानवर का चित्र बनवाएँ। कीमत जानने के लिए दीवार की फ़ोटो, माप और शहर भेजें।']
  ],
  'red-tomato': [
    ['Still life', 'paintings.', 'Choose an object you love for a kitchen or dining room painting. Ask about acrylic or oil.'],
    ['रंगों में', 'स्थिर चित्र।', 'अपनी रसोई या भोजन कक्ष के लिए पसंदीदा वस्तु और रंग चुनें। ऐक्रेलिक और तेल रंग के विकल्प पूछें।']
  ],
  'river-ghats': [
    ['Varanasi', 'river scenes.', 'Capture a morning on the Ganga. Send a photo or tell me which ghat you’d like me to paint.'],
    ['वाराणसी के', 'गंगा घाट।', 'घाट पर बिताई सुबह को एक पेंटिंग में सँजोएँ। अपने पसंदीदा घाट की फ़ोटो या उसका नाम भेजें।']
  ],
  'cow-and-sunflowers': [
    ['Playful', 'wall art.', 'Brighten a classroom or a child’s room with a custom mural. Send your theme, wall dimensions and city.'],
    ['दीवारों पर', 'चटख रंग।', 'बच्चों के कमरे या कक्षा के लिए रंगीन भित्ति चित्र बनवाएँ। अपनी पसंद, दीवार का माप और शहर भेजें।']
  ],
  'moored-boats': [
    ['Riverside', 'paintings.', 'Send a travel photo and tell me where you’ll hang the painting. I’ll help you choose a size.'],
    ['नदी किनारे', 'की यादें।', 'सफ़र की किसी खास तस्वीर को पेंटिंग में बदलवाएँ। आप इसे कहाँ लगाएँगे, बताएँ ताकि मैं आकार सुझा सकूँ।']
  ]
};

export const services = {
  'pencil-sketch': [
    ['Pencil sketches from photos', 'फ़ोटो से पेंसिल स्केच'],
    ['A pencil portrait brings out small details, from a familiar smile to the light in someone’s eyes. Soft shading works especially well for a single face against a simple background.', 'पेंसिल स्केच में मुस्कान और आँखों की चमक जैसी बारीकियाँ उभरती हैं। हल्की छाया और सादी पृष्ठभूमि एक चेहरे के चित्र के लिए अच्छी रहती है।'],
    ['Choose a sharp, unfiltered photograph taken in daylight. Include the hair and shoulders, and tell me which details you’d like to keep.', 'दिन की रोशनी में खींची हुई साफ़, बिना फ़िल्टर की फ़ोटो भेजें जिसमें बाल और कंधे भी दिखें। बताएँ कि कौन सी बारीकियाँ रखनी हैं।']
  ],
  'charcoal-portrait': [
    ['Charcoal portraits','चारकोल पोर्ट्रेट'],
    ['Charcoal gives me deep blacks and soft transitions. In the portrait above, a sliver of light picks out the folds of a turban and the lines around the eye.', 'चारकोल से गहरी काली और मुलायम धूसर छायाएँ बनती हैं। ऊपर के चित्र में हल्की रोशनी पगड़ी की सिलवटों और आँख के पास की रेखाओं को उभारती है।'],
    ['A photo with light falling from one side is ideal. Send one or two favourites and I’ll help you choose the one that works best in black and white.', 'एक तरफ़ से रोशनी पड़ती हुई फ़ोटो अच्छी रहती है। एक या दो तस्वीरें भेजें, मैं श्वेत-श्याम चित्र के लिए सही तस्वीर चुनने में मदद करूँगा।']
  ],
  'couple-sketch': [
    ['Couple sketches','कपल स्केच'],
    ['A wedding photograph, an anniversary or an ordinary afternoon together can be the starting point for a portrait of two people.', 'शादी की तस्वीर, सालगिरह या साथ बिताए किसी खास पल को दो लोगों के पोर्ट्रेट में बदलवाएँ।'],
    ['Send a photo where both faces are clear. If you have separate pictures, send both so I can check the angles and lighting. Mention your gift date in the first message.', 'ऐसी तस्वीर भेजें जिसमें दोनों चेहरे साफ़ दिखें। अलग तस्वीरें हों तो दोनों भेजें ताकि मैं रोशनी और कोण देख सकूँ। उपहार की तारीख पहले ही बता दें।']
  ],
  'family-portrait': [
    ['Family portraits','परिवार का पोर्ट्रेट'],
    ['A family portrait can focus on a parent and child or bring several generations into one drawing. The number of people helps me suggest a paper size with room for each face.', 'माता-पिता और बच्चे या कई पीढ़ियों का एक साथ चित्र बनवाएँ। लोगों की संख्या के अनुसार मैं कागज़ का आकार सुझा सकता हूँ ताकि हर चेहरा साफ़ दिखे।'],
    ['Send the original group photograph, along with the number of people to include. For a large group, share a closer photo of anyone whose face is hard to see.', 'समूह की मूल फ़ोटो और लोगों की संख्या भेजें। जिनका चेहरा साफ़ नहीं दिख रहा है उनकी एक अलग तस्वीर भी भेजें।']
  ]
};
export const questions = [
  [['How much does a custom sketch cost?', 'स्केच की कीमत कितनी है?'], ['The price depends on the size, medium and number of people. Send a photo on WhatsApp for a quote before you decide.', 'कीमत आकार, माध्यम और लोगों की संख्या पर निर्भर है। कीमत जानने के लिए WhatsApp पर फ़ोटो भेजें।']],
  [['Which photo should I send?', 'कैसी फ़ोटो भेजें?'], ['Choose the original photo with clear eyes and natural light. If you’re unsure, send two or three options and I’ll help you choose.', 'अच्छी रोशनी वाली मूल फ़ोटो भेजें जिसमें आँखें साफ़ दिखें। चाहें तो दो या तीन विकल्प भेजें, मैं चुनने में मदद करूँगा।']],
  [['Can I order a sketch as a gift?', 'क्या उपहार के लिए स्केच बनवा सकते हैं?'], ['Yes. Tell me the occasion, your city and when you need it so I can check the timing before you order.', 'हाँ। अवसर, शहर और तारीख बताएँ ताकि ऑर्डर से पहले मैं समय की पुष्टि कर सकूँ।']],
  [['How long will my portrait take?', 'पोर्ट्रेट बनने में कितना समय लगेगा?'], ['I’ll confirm a completion date after seeing your reference photo and checking my current commissions.', 'फ़ोटो और मौजूदा काम देखने के बाद मैं चित्र तैयार होने की तारीख बताऊँगा।']],
  [['Can I get delivery outside Varanasi?', 'क्या वाराणसी से बाहर डिलीवरी हो सकती है?'], ['Share your city and PIN code on WhatsApp. I’ll check available delivery options, cost and timing for your location.', 'WhatsApp पर अपना शहर और पिन कोड भेजें। मैं डिलीवरी के विकल्प, खर्च और समय की जानकारी दूँगा।']]
];
