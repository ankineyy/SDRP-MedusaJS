import { MedusaService } from "@medusajs/framework/utils"
import Ably from "ably"

class AblyService {
    private readonly client: Ably.Realtime
    constructor() {

        this.client = new Ably.Realtime(process.env.ABLY_API_KEY!)
    }

    async publish(channel: string, event: string, data: any) {
        const channelInstance = this.client.channels.get(channel)
        await channelInstance.publish(event, data)
    }
}

export default AblyService