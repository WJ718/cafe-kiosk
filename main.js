const { app, BrowserWindow } = require('electron');
const path = require('path');
const {spawn} = require('child_process');

let serverProcess;

function startServer() {
  const serverPath = path.join(__dirname, "server/app.js");

  serverProcess = spawn(
    "node",
    [serverPath],
    {stdio: "inherit"} // 서버 로그 Elctron 콘솔에 출력
  );
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    fullscreen: false,  
    kiosk: false,       
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('src/pages/home.html');
}

app.whenReady().then(() => {
  startServer(); // 서버 실행
  createWindow(); // 후 일렉트론 UI 활성화
});

app.on("will-quit", () => {
  if (serverProcess) {
    serverProcess.kill();
  }
});