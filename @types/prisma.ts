import { Facility, Flat } from "@prisma/client";

export type FlatWithRelations = Flat & { facilities: Facility[] };