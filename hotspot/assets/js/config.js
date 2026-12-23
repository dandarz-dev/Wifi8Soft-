// 0 = single vendo, and set the first "vendoIp"
// 1 = traditional (client choose a vendo), 
// 2 = interface name ( this will preserve one hotspot server ip only)
var VendoOption = 0;

//list here all node mcu address for multi vendo setup
var multiVendoAddresses = [
	{
		vendoName: "Main Vendo", //change accordingly to your vendo name
		vendoIp: "10.0.0.254", //change accordingly to your vendo ip
		interfaceName: "bridge1-HS", // hotspot interface name preser
	},
	{
		vendoName: "Vlan 101", //change accordingly to your vendo name
		vendoIp: "10.0.101.2", //change accordingly to your vendo ip
		interfaceName: "Vlan101", // hotspot interface name preser
	},
	{
		vendoName: "Vlan 102", //change accordingly to your vendo name
		vendoIp: "10.0.102.2", //change accordingly to your vendo ip
		interfaceName: "Vlan102", // hotspot interface name preser
	},
	{
		vendoName: "Vlan 103", //change accordingly to your vendo name
		vendoIp: "10.0.103.1", //change accordingly to your vendo ip
		interfaceName: "Vlan103", // hotspot interface name preser
	},
	{
		vendoName: "Vlan 104", //change accordingly to your vendo name
		vendoIp: "10.0.104.1", //change accordingly to your vendo ip
		interfaceName: "Vlan104", // hotspot interface name preser
	}
];

//0 means its login by username only, 1 = means if login by username + password
var loginOption = 0; //replace 1 if you want login voucher by username + password

var showPauseTime = true;

// Telegram Feature
var EnableTelegram = true;

// Notify for every coin inserted by custmer via Telegram.
var CoinDropNotify = true;

// Telegram Token
var  telegramToken  = "6513465796:AAFXeIFpIHPyi5Ijp2EGxlj1I3pRZf4TT--";

// Telegram ChatID
var  telechatId = "50873750--";

// If voucher starts with these letters then "Extend time" and "Pause time" will be removed
var noExpause = ['ME', 'Vc', 'MO', 'Ec'];
var Subscription = true; 
// if noExpause set above, replace true if you want to replace remaining time into "SUBSCRIPTION"

var bannerText = "Enjoy unlimited data connection";

var Footer = 'wifi<span style="color:#facc15">8</span>soft';