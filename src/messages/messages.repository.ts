import { readFile, writeFile } from "fs/promises";
import { Injectable } from "@nestjs/common";
@Injectable()
export class MessageRepository {
    async findOne(id: string){
        const content = await readFile('messages.json', 'utf-8'); 
        const messages = JSON.parse(content);
        return messages[id];
    }
    async findAll(){
        const content = await readFile('messages.json', 'utf-8');
                console.log(content);
        const messages = JSON.parse(content);
        return messages;
    }

    async create(content: string) {
        const fileContent = await readFile('messages.json', 'utf-8');
        const messages = JSON.parse(fileContent);
        const id = Math.floor(Math.random() * 99999);
        messages[id] = { id, content };
        await writeFile('messages.json', JSON.stringify(messages));
    }
}


