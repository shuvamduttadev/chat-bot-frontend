const stats = [
  { value: "26%", label: "increase in website bookings" },
  { value: "143%", label: "increase in client outreach" },
  { value: "20%", label: "more sales meetings held" },
  { value: "80%", label: "more team productivity" },
];

const Stats = () => (
  <section className="py-20 md:py-28 bg-secondary/40">
    <div className="container">
      <div className="grid md:grid-cols-3 gap-10 items-start">
        <div className="md:col-span-2">
          <h2 className="text-3xl md:text-5xl font-bold max-w-md">See how businesses grow with Slottr</h2>
        </div>
        <p className="text-muted-foreground text-sm md:pt-4">
          Learn how thousands of teams are using our scheduling automation platform to create real value for their customers.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-4xl md:text-5xl font-bold tracking-tight">{s.value}</div>
            <div className="mt-2 text-sm text-muted-foreground max-w-[180px]">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
