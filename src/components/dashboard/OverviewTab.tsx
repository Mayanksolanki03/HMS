export const OverviewTab = () => {
  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">Overview</h3>
        <p className="text-muted-foreground">Insights and trends from your clinic data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Patient Demographics Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-4">Patient Demographics</h4>
          <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 bg-healthcare-primary/20 rounded-lg mb-2 mx-auto flex items-end justify-center p-2">
                <div className="grid grid-cols-5 gap-1 h-full w-full">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="grid grid-rows-4 gap-1 h-full">
                      <div className="bg-healthcare-primary rounded-sm opacity-60"></div>
                      <div className="bg-success rounded-sm opacity-80"></div>
                      <div className="bg-healthcare-primary rounded-sm opacity-40"></div>
                      <div className="bg-success rounded-sm opacity-60"></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-healthcare-primary rounded"></div>
                  <span>Male</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-success rounded"></div>
                  <span>Female</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Appointment Types */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-4">Appointment Types</h4>
          <p className="text-sm text-muted-foreground mb-4">Distribution by service category</p>
          <div className="h-48 flex items-center justify-center">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-8 border-muted/30 relative">
                <div className="absolute inset-0 rounded-full" style={{
                  background: `conic-gradient(
                    hsl(var(--healthcare-primary)) 0deg 108deg,
                    hsl(var(--success)) 108deg 180deg,
                    hsl(var(--destructive)) 180deg 216deg,
                    hsl(var(--muted)) 216deg 288deg,
                    hsl(var(--accent)) 288deg 360deg
                  )`
                }}></div>
                <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium">35%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Revenue Sources */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-4">Revenue Sources</h4>
          <p className="text-sm text-muted-foreground mb-4">Breakdown by department</p>
          <div className="space-y-3">
            {[
              { name: "Orthopedics", value: 85, color: "bg-success" },
              { name: "Neurology", value: 65, color: "bg-success" },
              { name: "Oncology", value: 45, color: "bg-success" }
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground">{item.name}</span>
                  <span className="text-muted-foreground">{item.value}%</span>
                </div>
                <div className="w-full bg-muted/30 rounded-full h-2">
                  <div 
                    className={`${item.color} h-2 rounded-full transition-all`}
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patient Satisfaction */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-2">Patient Satisfaction</h4>
          <p className="text-sm text-muted-foreground mb-6">Based on feedback surveys</p>
          <div className="space-y-4">
            {[
              { label: "Overall Experience", value: 87, color: "bg-success" },
              { label: "Wait Times", value: 72, color: "bg-success" },
              { label: "Staff Friendliness", value: 94, color: "bg-success" },
              { label: "Treatment Effectiveness", value: 89, color: "bg-success" }
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-foreground">{item.label}</span>
                  <span className="text-foreground font-medium">{item.value}%</span>
                </div>
                <div className="w-full bg-muted/30 rounded-full h-2">
                  <div 
                    className={`${item.color} h-2 rounded-full transition-all`}
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Staff Performance */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-2">Staff Performance</h4>
          <p className="text-sm text-muted-foreground mb-6">Top performing staff members</p>
          <div className="space-y-4">
            {[
              { name: "Dr. Sarah Chen", role: "Cardiologist", patients: 42, rating: "4.9/5", initial: "S" },
              { name: "Dr. Sarah Chen", role: "Cardiologist", patients: 38, rating: "4.8/5", initial: "M" },
              { name: "Dr. Sarah Chen", role: "Cardiologist", patients: 35, rating: "4.7/5", initial: "E" },
              { name: "Nurse Robert Kim", role: "Head Nurse", patients: 56, rating: "4.9/5", initial: "R" }
            ].map((staff, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-healthcare-primary text-white rounded-full flex items-center justify-center font-medium">
                  {staff.initial}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-foreground">{staff.name}</p>
                      <p className="text-sm text-muted-foreground">{staff.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{staff.patients} patients</p>
                      <p className="text-sm text-muted-foreground">Rating: {staff.rating}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};