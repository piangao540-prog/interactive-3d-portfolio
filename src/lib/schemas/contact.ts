import { z } from "zod"

export const contactSchema = z.object({
    name: z.string().min(2, "名字至少2个字符").max(50),
    email: z.email("邮箱格式不正确"),
    message: z.string().min(10, "内容至少10个字符").max(1000)
})