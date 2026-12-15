import { Injectable } from "@nestjs/common";
import { asc } from "drizzle-orm";
import { attachments } from "../db/attachments/schema";
import { categories } from "../db/categories/schema";
import { getDatabase } from "../db/database";
import { playbooks } from "../db/playbook/schema";

@Injectable()
export class ExtentionBackendService {
  async getAllExtentionData() {
    const database = getDatabase();

    const [categoryRows, playbookRows, attachmentRows] = await Promise.all([
      database
        .select()
        .from(categories)
        .orderBy(asc(categories.position), asc(categories.name)),
      database
        .select()
        .from(playbooks)
        .orderBy(asc(playbooks.position), asc(playbooks.name)),
      database.select().from(attachments).orderBy(asc(attachments.createdAt)),
    ]);

    return {
      categories: categoryRows.map((row) => ({
        id: row.id,
        workspace_id: row.workspaceId,
        parent_category_id: row.parentCategoryId,
        name: row.name,
        icon: row.icon,
        position: row.position,
        active: row.active,
        created_at: row.createdAt,
        updated_at: row.updatedAt,
      })),
      playbooks: playbookRows.map((row) => ({
        id: row.id,
        workspace_id: row.workspaceId,
        category_id: row.categoryId,
        name: row.name,
        button_label: row.buttonLabel,
        prompt: row.prompt,
        icon: row.icon,
        position: row.position,
        active: row.active,
        auto_send: row.autoSend,
        user_id: row.userId,
        created_at: row.createdAt,
        updated_at: row.updatedAt,
      })),
      attachments: attachmentRows.map((row) => ({
        id: row.id,
        workspace_id: row.workspaceId,
        playbook_id: row.playbookId,
        file_name: row.fileName,
        file_url: row.fileUrl,
        file_type: row.fileType,
        created_at: row.createdAt,
      })),
    };
  }
}
