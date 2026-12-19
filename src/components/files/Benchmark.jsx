import { BRANDS } from "../../constants";
import { Code } from "../../lib/highlight";
import { EditorFile, Heading } from "./EditorFile";

const SNIPPET = `
// IntellTech · dashboard processing
[MemoryDiagnoser]
public class DashboardLoadBenchmark
{
    [Benchmark(Baseline = true)]
    public void LoadDashboard_Before() => Legacy.Process(points);

    // Refactored with affine transformations
    [Benchmark]
    public void LoadDashboard_After() => Affine.Process(points);
}`;

export function Benchmark() {
  return (
    <EditorFile
      id="benchmark"
      title={
        <Heading id="benchmark-title" level={2} marker="//">
          Performance, measured.
        </Heading>
      }
    >
      <p className="prose">
        A dashboard at IntellTech took <strong>46 minutes</strong> to load. I refactored its processing using affine
        transformations and brought it down to <strong className="accent">26 seconds</strong> — one bottleneck, a
        measurable difference.
      </p>
      <div className="bench-grid">
        <Code lang="cs">{SNIPPET}</Code>
        <div className="window bench-result">
          <div className="window-bar">
            <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
            <span>Benchmark results</span>
            <img className="mini-logo" src={BRANDS.intelltech.logo} alt="IntellTech" width="80" height="20" loading="lazy" />
          </div>
          <table className="bench-table">
            <thead>
              <tr>
                <th scope="col">Method</th>
                <th scope="col">Mean</th>
                <th scope="col">Ratio</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">LoadDashboard_Before</th>
                <td>46.0 min</td>
                <td>1.000</td>
              </tr>
              <tr className="is-good">
                <th scope="row">LoadDashboard_After</th>
                <td>26.0 s</td>
                <td>0.009</td>
              </tr>
            </tbody>
          </table>
          <div className="bars" aria-hidden="true">
            <span>before</span>
            <i style={{ width: "100%" }} />
            <span>after</span>
            <i className="is-good" style={{ width: "0.94%" }} />
          </div>
          <p className="bench-summary">
            <span className="tk-c">{"// "}</span>~106× faster · <span className="accent">−99.1%</span> load time
          </p>
        </div>
      </div>
    </EditorFile>
  );
}
