import WebSocket from "ws";
const static_url = 'wss://chat.streamed.su/chat?channel=';
const id = "atletico-madrid-vs-real-madrid-2070326"
const url = static_url + id;
const name_ = "Spammer ";

//const text = "kid is mad spam spam spam spam kid is mad spam spam spam spam kid is mad spam spam spam spam kid is mad spam spam spam spam kid is mad spam spam spam spam kid is mad spam spam spam spam ";
//const text = "HI";
const text = "The USA s*cks";
const token = "0.hnUZF1QyAhViN9mKj1TBxqU-pGLDC0M7bXtk2SYPzuJbo2_KMyJHdb_h05ThxW1hfd8i6ondQrUWnhK_PIftih-AYDNmLf5PeOEeinmaMDwu_e8D3ZYKXyfQyMcLAFi-M5WrjkYJNVY9c74J6_VF4tPmESohrSrCVklBuNH1j1OQEI9_0qUUpSdx-qoeLoXdQrYnnP2FswpVI3FRxkDSW9BkJjcxmYZm-H6tYH3XO73trXDNDGtxkozU2MRIFC8nA2GeaickZXKlZ-dPo4oBVR4Tarnbr2w3yybuW-F2Kc7V61pMqoUB5Q3M6s_Reagxr6y_WF_EnlPbThMU3nhAo_HZq5MBqtA6pC0RWiVe7H68x-6ZeuMYYlw1NBV4ZaqamsUL9Dq7TDWVoxtoWvN2vWOg1Atm0_sz2UcqLGQaHYsqKlaNgogArRJuEBPvicOQ0GdjfnM60WIXWXT3GDxNk8_qz1dQGqa1SFwTEXUFyi3VsIyVhrQAXWDPsJ2_Y1fabBNhYLIKLn-FMlpQcBPUYTerP9nwZRPe2eITGHbUxM1iAUAVy96mgAF_syWazJABcEKkbeYzU4tNL5ZeZv9rgwkfDtwdG1LRLIMt8gOmCAK9Go5s6w3I82_pQqw0ubfk-j5OLTay2wb7q92cNPQQic1Nn1pAls4SpfVkKirsek7-EXHpGz46nQ2gQevXnY1nSml_Zzga_e5QTFiFB6PTezlRNncuVqla3Tgi8gGvTgk.cvjmfFtx0A-S9tmWohTfjg.83ac328c96fe58df3f5be244d77ba1dc70a2fa665c0bfc85b8e72fddbd20eb9e";

const spam = (name) => {
    const ws = new WebSocket(url);
    ws.onmessage = function({ data }) {
        //console.log(data);
    };
    ws.onopen = function() {
        console.log('opened ws');

        
        ws.send(token);
        ws.send(name_ + name);
        console.log(name_ + name);

        setInterval(
            () => {
                ws.send(text);
            },                                                                                                                                                                                                                   //here
            5000
        )
    };
    ws.onerror = function() {
        
        console.log('error');
    };
    ws.onclose = function(e) {
        console.log('closed');
        
            
    };
};

setTimeout(spam,500, "01");


/*
window.turnstile.render("#hidden", {
                        sitekey: "0x4AAAAAAAkvKraQY_9hzpmB",
                        callback(r$) {
                            console.log(r$)
                        },
                        retry: "never"
                    })
                        */
