const contact = document.createElement("div");

const contactItems = [
    {
        header: "Get In Touch",
        content: "We'd love to hear from you!",
    },
    {
        header: "Address",
        content: "123 Flavor Street, Food City",
    },
    {
        header: "Phone",
        content: "+1(234) 567-890",
    },
    {
        header: "Email",
        content: "contact@savoryhaven.com",
    },
    {
        header: "Opening Hours",
        content: "Monday- Friday: 10:00 AM - 10:00 PM",
        content2: "Saturday- Sunday: 12:00 PM - 11:00 PM", 
    },
    {
        header: "Follow Us",
        content: "Stay updated with our latest dishes and offers on social media.",
    }, 
]


function createContactItem({header, content, content2}){
    const container = document.createElement("div");
    
    const head = document.createElement("h3");
    head.textContent = header;

    const body1 = document.createElement("p");
    body1.textContent = content;

    container.append(head, body1)

    if(content2){
        const body2 = document.createElement("p");
        body2.textContent = content2;
        container.append(body2);
    }
    

    return container;
}


contactItems.forEach(item =>{
    const element = createContactItem(item);
    contact.append(element);
   
})


export {contact}


