import {createInterface} from 'node:readline/promises';
import {readFileSync,writeFileSync} from 'node:fs';
import {stdin,stdout} from 'node:process';
const io=createInterface({input:stdin,output:stdout});
try {
  console.log('VIBE CODER • Test workflow setup. No password or OAuth secret is needed here.');
  const link=(await io.question('Paste the private spreadsheet URL or ID: ')).trim();
  const id=link.match(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/([\w-]+)/)?.[1]||link;
  if(!/^[\w-]{20,}$/.test(id)) throw Error('Invalid Google Sheet URL or ID');
  const email=(await io.question('Your own test email: ')).trim();
  if(!/^[a-zA-Z0-9][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) throw Error('Invalid email address');
  const template=readFileSync('n8n/vipe.json','utf8');
  writeFileSync('n8n/Ready.json',template.replaceAll('YOUR_SHEET_ID',id).replaceAll('YOUR_OWN_EMAIL',email));
  console.log('Import n8n/Ready.json and connect the Google credentials. Test mode is ON. Keep this file private.');
} catch (e) {console.error(e.message);process.exitCode=1;}
finally {io.close();}
