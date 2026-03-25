import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2, Plus, PowerOff, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAddCode,
  useAllRedemptions,
  useAvailableCodes,
  useDeactivateCode,
} from "../hooks/useQueries";

export default function AdminPanel() {
  const { data: codes } = useAvailableCodes();
  const { data: allRedemptions } = useAllRedemptions();
  const addCodeMutation = useAddCode();
  const deactivateMutation = useDeactivateCode();

  const [form, setForm] = useState({
    code: "",
    rewardName: "",
    description: "",
    maxClaims: "100",
  });

  const handleAdd = async () => {
    if (!form.code || !form.rewardName) {
      toast.error("Code and reward name are required");
      return;
    }
    await addCodeMutation.mutateAsync({
      code: form.code.toUpperCase(),
      rewardName: form.rewardName,
      description: form.description,
      maxClaims: BigInt(Number.parseInt(form.maxClaims) || 100),
    });
    toast.success(`Code ${form.code.toUpperCase()} added successfully!`);
    setForm({ code: "", rewardName: "", description: "", maxClaims: "100" });
  };

  const handleDeactivate = async (id: bigint, code: string) => {
    await deactivateMutation.mutateAsync(id);
    toast.success(`Code ${code} deactivated`);
  };

  return (
    <section className="py-16 bg-background border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-8">
          <ShieldCheck className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-bold text-foreground">Admin Panel</h2>
          <Badge className="bg-primary/10 text-primary border-0">
            Admin Only
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add Code Form */}
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-primary" /> Add New Code
            </h3>
            <div className="space-y-3">
              <div>
                <Label htmlFor="admin-code">Promo Code</Label>
                <Input
                  id="admin-code"
                  value={form.code}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, code: e.target.value }))
                  }
                  placeholder="e.g. MOPAI500"
                  className="font-mono tracking-widest mt-1"
                  data-ocid="admin.input"
                />
              </div>
              <div>
                <Label htmlFor="admin-reward">Reward Name</Label>
                <Input
                  id="admin-reward"
                  value={form.rewardName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, rewardName: e.target.value }))
                  }
                  placeholder="e.g. 500 Bonus Points"
                  className="mt-1"
                  data-ocid="admin.input"
                />
              </div>
              <div>
                <Label htmlFor="admin-desc">Description</Label>
                <Input
                  id="admin-desc"
                  value={form.description}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                  placeholder="Reward description"
                  className="mt-1"
                  data-ocid="admin.input"
                />
              </div>
              <div>
                <Label htmlFor="admin-max">Max Claims</Label>
                <Input
                  id="admin-max"
                  type="number"
                  value={form.maxClaims}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, maxClaims: e.target.value }))
                  }
                  min="1"
                  className="mt-1"
                  data-ocid="admin.input"
                />
              </div>
              <Button
                onClick={handleAdd}
                disabled={addCodeMutation.isPending}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                data-ocid="admin.submit_button"
              >
                {addCodeMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Adding...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" /> Add Code
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Codes Table */}
          <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-bold text-foreground">
                All Codes ({codes?.length ?? 0})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <Table data-ocid="admin.table">
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Reward</TableHead>
                    <TableHead>Claims</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {codes?.map((c, i) => (
                    <TableRow
                      key={c.id.toString()}
                      data-ocid={`admin.row.${i + 1}`}
                    >
                      <TableCell className="font-mono text-xs font-bold">
                        {c.code}
                      </TableCell>
                      <TableCell className="text-xs">{c.rewardName}</TableCell>
                      <TableCell className="text-xs">
                        {Number(c.currentClaims)}/{Number(c.maxClaims)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            c.isActive
                              ? "bg-success/10 text-success border-0"
                              : "bg-muted text-muted-foreground border-0"
                          }
                        >
                          {c.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {c.isActive && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeactivate(c.id, c.code)}
                            disabled={deactivateMutation.isPending}
                            className="h-7 text-xs border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                            data-ocid={`admin.delete_button.${i + 1}`}
                          >
                            <PowerOff className="w-3 h-3 mr-1" />
                            Off
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>

        {/* All redemptions */}
        {allRedemptions && allRedemptions.length > 0 && (
          <div className="mt-8 bg-card rounded-xl border border-border shadow-card overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-bold text-foreground">
                All Redemptions ({allRedemptions.length})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Reward</TableHead>
                    <TableHead>User</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allRedemptions.map((r) => (
                    <TableRow key={`${r.userId.toString()}-${r.code}`}>
                      <TableCell className="font-mono text-xs font-bold">
                        {r.code}
                      </TableCell>
                      <TableCell className="text-xs">{r.rewardName}</TableCell>
                      <TableCell className="text-xs font-mono text-muted-foreground">
                        {r.userId.toString().slice(0, 12)}...
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
