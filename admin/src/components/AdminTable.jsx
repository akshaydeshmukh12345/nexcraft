export default function AdminTable({
  head = [],
  isEmpty = false,
  emptyMessage = "Nothing here yet.",
  emptyAction = null,
  children,
}) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {head.map((column, index) => (
              <th key={typeof column === "string" ? column : `col-${index}`}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isEmpty ? (
            <tr>
              <td className="table-empty" colSpan={head.length || 1}>
                <span>{emptyMessage}</span>
                {emptyAction}
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  );
}
