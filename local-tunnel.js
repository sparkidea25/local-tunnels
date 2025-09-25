    // const localtunnel = require('localtunnel');

    // (async () => {
    //   const tunnel = await localtunnel({ port: 5030 }); // Replace 8080 with your desired port

    //   // the assigned public url for your tunnel
    //   // i.e. https://abcdefgjhij.localtunnel.me
    //   console.log(tunnel.url);

    //   tunnel.on('close', () => {
    //     // Handle tunnel closure, e.g., attempt to restart
    //     console.log('Tunnel closed. Restarting...');
    //     // You might want to implement a retry mechanism here
    //   });
    // })();

const localtunnel = require('localtunnel');
const os = require('os');

// Get your current computer IP (first non-internal IPv4 address)
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (let iface of Object.values(interfaces)) {
    for (let details of iface) {
      if (details.family === 'IPv4' && !details.internal) {
        return details.address;
      }
    }
  }
  return '127.0.0.1'; // fallback
}

(async () => {
  const localIP = getLocalIP();
  console.log(`Using local IP: ${localIP}`);

  const tunnel = await localtunnel({
    port: 5030,          // your app port
    local_host: localIP, // force localtunnel to bind to your IP
  });

  // assigned public URL
  console.log(`Tunnel running at: ${tunnel.url}`);

  tunnel.on('close', () => {
    console.log('Tunnel closed. Restarting...');
    // retry logic could go here
  });
})();
