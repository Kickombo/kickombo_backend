import { MatchStatus } from "@/prisma/generated/client";
import { PredictionSettlementService } from "@/services/prediction";
import { BaseSeeder } from "./BaseSeeder";
import { t } from "@/messages";
import { log } from "@/services/logger";

/**
 * Settlement seeder class: settles completed matches through the real
 * settlement service, so seeded points and credibility follow the rules
 */
export class SettlementSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_SETTLEMENT"));

    const settlement = new PredictionSettlementService(this.prisma);
    const completed = await this.prisma.match.findMany({
      where: { status: MatchStatus.COMPLETED },
      select: { id: true },
    });

    for (const { id } of completed) {
      await settlement.settleMatch(id);
    }
  }
}
