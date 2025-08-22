import { MessageRepository } from "./messages.repository";

export class MessageService {
    

    constructor(private readonly messageRepository: MessageRepository) {
    }

    async findOne(id: string) {
        return this.messageRepository.findOne(id);
    }

    async findAll() {
        return this.messageRepository.findAll();
    }

    async create(content: string) {
        return this.messageRepository.create(content);
    }
}