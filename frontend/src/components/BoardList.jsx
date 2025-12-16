import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getBoards, deleteBoard } from '../api/boardApi'
import './BoardList.css'

function BoardList() {
  const [boards, setBoards] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    fetchBoards()
  }, [page])

  const fetchBoards = async () => {
    try {
      setLoading(true)
      const response = await getBoards(page, 10)
      setBoards(response.data)
      setPagination(response.pagination)
    } catch (error) {
      console.error('게시글 목록 불러오기 실패:', error)
      alert('게시글 목록을 불러오는데 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, e) => {
    e.stopPropagation()
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return
    }

    try {
      await deleteBoard(id)
      alert('게시글이 삭제되었습니다.')
      fetchBoards()
    } catch (error) {
      console.error('게시글 삭제 실패:', error)
      alert('게시글 삭제에 실패했습니다.')
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('ko-KR')
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div className="board-list">
      <div className="board-header">
        <h2>게시글 목록</h2>
        <Link to="/write" className="btn btn-primary">
          글쓰기
        </Link>
      </div>

      <table className="board-table">
        <thead>
          <tr>
            <th>번호</th>
            <th>제목</th>
            <th>작성자</th>
            <th>조회수</th>
            <th>작성일</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {boards.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty-message">
                게시글이 없습니다.
              </td>
            </tr>
          ) : (
            boards.map((board, index) => (
              <tr key={board._id}>
                <td>{pagination.total - (page - 1) * pagination.limit - index}</td>
                <td>
                  <Link to={`/board/${board._id}`} className="board-title">
                    {board.title}
                  </Link>
                </td>
                <td>{board.author}</td>
                <td>{board.views}</td>
                <td>{formatDate(board.createdAt)}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => navigate(`/edit/${board._id}`)}
                      className="btn btn-sm btn-edit"
                    >
                      수정
                    </button>
                    <button
                      onClick={(e) => handleDelete(board._id, e)}
                      className="btn btn-sm btn-delete"
                    >
                      삭제
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="btn btn-page"
          >
            이전
          </button>
          <span className="page-info">
            {page} / {pagination.totalPages}
          </span>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === pagination.totalPages}
            className="btn btn-page"
          >
            다음
          </button>
        </div>
      )}
    </div>
  )
}

export default BoardList

