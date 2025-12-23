import dict from "./status_codes.json";

// TODO 数据来源 - https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Reference/Status
export default function HttpStatusCode() {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>编码</th>
            <th>短语</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(dict).map((v) => {
            return (
              <tr key={v.code}>
                <td>{v.code}</td>
                <td>{v.phrase}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
