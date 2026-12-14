# Nätverk och kommunikation
Här presenteras labbar för TCP/IP, Serial monitor i Arduino, HTTP och MQTT.

## TCP/IP
Genom att använda kommandona `ipconfig`, `ipconfig /all` och `route print` tog jag reda på datorns IP-adress, subnet mask, DNS och default gateway.

<img src="ipconfig-skolan.png" alt="Exempel på ipconfig gjord i skolan" width="500">

| Term | Svar |
| --- | --- |
| IP-adress | 193.11.238.27 |
| Subnet Mask | 255.255.252.0 |
| DNS | 130.243.76.76 |
| Default Gateway | 193.11.236.1 |

- När jag är i skolan är IP-adressen publik, det ser jag eftersom den börjar med 193.
- IP-adresser som börjar med `192.168.`, `10.` eller `172.16.–172.31.` är privata.
- DNS: som växeln på jobbet. Jag skriver en webbadress, och datorn frågar DNS vilka koordinater (IP-adress) den har.
- Default gateway: en mellanhand för allt som ska skickas ut ur hemnätet. Hemma är det min router.

## Serial Monitor i Arduino
Kodexempel:
```cpp
void setup() {
  Serial.begin(115200);          // starta seriell port, hastighet 115200
}

void loop() {
  Serial.println("Hej från Anna!");  // skicka en rad text
  Serial.print("Tid sedan start (ms): ");
  Serial.println(millis());           // millis() = millisekunder sedan start
  delay(1000);                        // vänta 1 sekund
}
```

<img src="serial-monitor.png" alt="Serial Monitor på 115200 baud som skriver Hej från Anna! varje sekund" width="500">

## HTTP
HTTP är språket som används mellan webbläsare och server. Webbläsaren skickar en request och servern svara med ett response.

- Du kan skicka data från en webbsida med `POST` och `GET`.
- I `POST` lagras datan som skickas i förfrågans kropp och är inte synligt i adressfältet.
- I `GET` lagras datan i en frågesträng, i adressen efter ett ? Exempel: [https://github.com/anna-lindblom?tab=repositories&q=ite130](https://github.com/anna-lindblom?tab=repositories&q=ite130)
- För- och nackdelar med metoderna

|  | GET | POST  |
| --- | --- | --- |
| + | Enkelt, adressen kan sparas som bokmärke och delas | Datan syns inte i adressfältet. Kan skicka mycket data, även filer |
| - | Allt syns i adressen och webläsarhistoriken. Begränsad längd. Olämpligt för lösenord | Kan inte bokmärkas. Uppdaterar man sidan frågar webläsaren om den ska skicka igen |

## MQTT
- Rad 28: talar om vilken broker som används, `broker.mqtt-dashboard.com`
- Rad 92: publicerar meddelandet `Hello world` på topic `outTopic`, men bara när anslutningen till brokern lyckas
- Rad 94: prenumererar på topic `inTopic`
- Data publiceras på `outTopic`
- Subscribe sker på `inTopic`

[Tillbaka till huvud-README](../README.md)

