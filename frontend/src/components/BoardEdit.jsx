import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getBoard, updateBoard } from '../api/boardApi'
import './BoardWrite.css'

function BoardEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: ''
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBoard()
  }, [id])

  const fetchBoard = async () => {
    try {
      setLoading(true)
      const response = await getBoard(id)
      setFormData({
        title: response.data.title,
        content: response.data.content,
        author: response.data.author
      })
    } catch (error) {
      console.error('게시글 불러오기 실패:', error)
      alert('게시글을 불러오는데 실패했습니다.')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.title.trim() || !formData.content.trim()) {
      alert('제목과 내용을 입력해주세요.')
      return
    }

    try {
      await updateBoard(id, formData)
      alert('게시글이 수정되었습니다.')
      navigate(`/board/${id}`)
    } catch (error) {
      console.error('게시글 수정 실패:', error)
      alert('게시글 수정에 실패했습니다.')
    }
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div className="board-write">
      <h2>게시글 수정</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">제목</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="제목을 입력하세요"
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">작성자</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="작성자 (선택사항)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">내용</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            rows="15"
            placeholder="내용을 입력하세요"
          />
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate(-1)} className="btn btn-secondary">
            취소
          </button>
          <button type="submit" className="btn btn-primary">
            수정
          </button>
        </div>
      </form>
    </div>
  )
}

export default BoardEdit

