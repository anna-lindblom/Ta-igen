# Nätverk och kommunikation
Här presenteras labbar för TCP/IP, Serial monitor i Arduino, HTTP och MQTT.

## TCP/IP
Genom att använda kommandona `ipconfig`, `ipconfig /all` och `route print` tog jag reda på datorns IP-adress, subnet mask, DNS och default gateway.

![Exempel på ipconfig gjord i skolan](ipconfig-skolan.png)

| Term | Svar |
| --- | --- |
| IP-adress | 193.11.238.27 |
| Subnet Mask | 255.255.252.0 |
| DNS | 130.243.76.76 |
| Default Gateway | 193.11.236.1 |

- När jag är i skolan är IP-adressen publik, det ser jag eftersom den börjar med 193.
- IP-adresser som börjar med `192.168.`, `10.` eller `172.16.–172.31.` är privata.