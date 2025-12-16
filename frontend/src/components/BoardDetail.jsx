import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getBoard, deleteBoard } from '../api/boardApi'
import './BoardDetail.css'

function BoardDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [board, setBoard] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBoard()
  }, [id])

  const fetchBoard = async () => {
    try {
      setLoading(true)
      const response = await getBoard(id)
      setBoard(response.data)
    } catch (error) {
      console.error('게시글 불러오기 실패:', error)
      alert('게시글을 불러오는데 실패했습니다.')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return
    }

    try {
      await deleteBoard(id)
      alert('게시글이 삭제되었습니다.')
      navigate('/')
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

  if (!board) {
    return <div className="loading">게시글을 찾을 수 없습니다.</div>
  }

  return (
    <div className="board-detail">
      <div className="detail-header">
        <h2>{board.title}</h2>
        <div className="detail-meta">
          <span>작성자: {board.author}</span>
          <span>조회수: {board.views}</span>
          <span>작성일: {formatDate(board.createdAt)}</span>
          {board.updatedAt !== board.createdAt && (
            <span>수정일: {formatDate(board.updatedAt)}</span>
          )}
        </div>
      </div>

      <div className="detail-content">
        <pre>{board.content}</pre>
      </div>

      <div className="detail-actions">
        <Link to="/" className="btn btn-secondary">
          목록
        </Link>
        <button onClick={() => navigate(`/edit/${id}`)} className="btn btn-edit">
          수정
        </button>
        <button onClick={handleDelete} className="btn btn-delete">
          삭제
        </button>
      </div>
    </div>
  )
}

export default BoardDetail

